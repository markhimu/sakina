// Turns raw/ photos and the client's logo into web-ready files.
//   npm run images
// raw/*.jpg          Unsplash stock (free licence), downloaded Dec 2026
// raw/client/*       the clinic's own photos: doctors, reel thumbnails, blog art (sakinahealthcenter.com)
// Each photo is written twice: <name>.webp (max 1800px) and <name>-sm.webp (max 760px),
// and app/data/images.json records real dimensions so <Pic> can reserve space.
import sharp from 'sharp'
import fs from 'node:fs'
import path from 'node:path'

const OUT = 'public/images'
const MANIFEST = 'app/data/images.json'
fs.mkdirSync(OUT, { recursive: true })

const sources = {}
for (const f of fs.readdirSync('raw')) if (/\.(jpe?g|png)$/i.test(f)) sources[f.replace(/\.[^.]+$/, '')] = path.join('raw', f)
for (const f of fs.readdirSync('raw/client')) if (/\.(jpe?g|png)$/i.test(f)) sources[f.replace(/\.[^.]+$/, '')] = path.join('raw/client', f)
// Real branch photos (WhatsApp, Dec 2026), deduplicated and renamed <branch>-NN by hand from ../revision.
const branchPhotos = new Set()
for (const f of fs.readdirSync('raw/branches')) if (/\.jpe?g$/i.test(f)) { const n = f.replace(/\.[^.]+$/, ''); sources[n] = path.join('raw/branches', f); branchPhotos.add(n) }

// Photos the client supplied in ../ (Dec 2026), cropped to the frame each one fills on the site.
// Crop boxes are fractions of the original: left, top, width, height.
const clientCrops = {
  'parents-newborn': ['../1.jfif', { left: 0, top: 0, width: 1, height: 0.95 }], // landscape; trims the UNICEF credit at the bottom
  'father-lift': ['../2.jpg', { left: 0.262, top: 0, width: 0.5334, height: 1 }], // 4:5 hero arch
  'mother-baby-smile': ['../3.jpg', { left: 0, top: 0.05, width: 1, height: 0.8333 }], // 4:5 arch / age circle
  'bd-mother-sari': ['../3.jpg', { left: 0, top: 0.115, width: 1, height: 0.5 }], // 4:3 blog card, same photo
  'boy-smile': ['../4.png', { left: 0.343, top: 0, width: 0.657, height: 1 }], // 5:6 arch
}
for (const [name, [file]] of Object.entries(clientCrops)) sources[name] = file

const manifest = {}
for (const [name, file] of Object.entries(sources)) {
  let input = file
  const crop = clientCrops[name]?.[1]
  if (crop) {
    const { width: w, height: h } = await sharp(file).metadata()
    input = await sharp(file).rotate().extract({
      left: Math.round(w * crop.left), top: Math.round(h * crop.top),
      width: Math.round(w * crop.width), height: Math.round(h * crop.height),
    }).toBuffer()
  }
  let base = sharp(input).rotate().flatten({ background: '#ffffff' })
  // phone shots of the clinics: a touch brighter, warmer colour, crisper
  if (branchPhotos.has(name)) base = base.modulate({ brightness: 1.04, saturation: 1.08 }).linear(1.04, -4).sharpen({ sigma: 0.7 })
  const big = await base.clone().resize({ width: 1800, withoutEnlargement: true }).webp({ quality: 78, effort: 5 }).toFile(path.join(OUT, `${name}.webp`))
  await base.clone().resize({ width: 760, withoutEnlargement: true }).webp({ quality: 74, effort: 5 }).toFile(path.join(OUT, `${name}-sm.webp`))
  manifest[name] = { w: big.width, h: big.height }
  console.log(name.padEnd(22), `${big.width}x${big.height}`)
}

// Logo: the client's stacked 1101px PNGs (teal and white). The header needs mark + wordmark side by side,
// so both parts are cut out separately. sharp runs trim() before extract() in one pipeline: crop, then trim.
const LOGO_DIR = '../_logo/SAKINA PNG LOGO'
const variants = { teal: 'Sakina--Logo.png', white: 'Sakina--Logo-2.png' }
const cut = async (file, box) => {
  const c = await sharp(file).extract(box).png().toBuffer()
  return sharp(c).trim({ threshold: 10 }).png().toBuffer()
}
for (const [v, f] of Object.entries(variants)) {
  const file = path.join(LOGO_DIR, f)
  const mark = await cut(file, { left: 380, top: 230, width: 330, height: 320 })
  const word = await cut(file, { left: 160, top: 599, width: 775, height: 245 })
  await sharp(mark).resize({ height: 200 }).png({ compressionLevel: 9 }).toFile(path.join(OUT, `logo-mark-${v}.png`))
  await sharp(word).resize({ height: 140 }).png({ compressionLevel: 9 }).toFile(path.join(OUT, `logo-word-${v}.png`))
  // stacked logo (mark above wordmark): the client's main logo
  const stackCrop = await sharp(file).extract({ left: 140, top: 220, width: 820, height: 640 }).png().toBuffer()
  await sharp(await sharp(stackCrop).trim({ threshold: 10 }).png().toBuffer()).resize({ height: 260 }).png({ compressionLevel: 9 }).toFile(path.join(OUT, `logo-stack-${v}.png`))
  if (v === 'teal') {
    const clear = { r: 0, g: 0, b: 0, alpha: 0 }
    await sharp(mark).resize(64, 64, { fit: 'contain', background: clear }).png().toFile('public/favicon.png')
    await sharp({ create: { width: 180, height: 180, channels: 4, background: '#ffffff' } })
      .composite([{ input: await sharp(mark).resize(130, 130, { fit: 'contain', background: clear }).toBuffer(), gravity: 'center' }])
      .png().toFile('public/apple-touch-icon.png')
  }
}
const wm = await sharp(path.join(OUT, 'logo-word-teal.png')).metadata()
const mm = await sharp(path.join(OUT, 'logo-mark-teal.png')).metadata()
console.log(`logo-mark ${mm.width}x${mm.height}, logo-word ${wm.width}x${wm.height}, favicon, apple-touch-icon`)

fs.writeFileSync(MANIFEST, JSON.stringify(manifest, null, 2) + '\n')
console.log(`\n${Object.keys(manifest).length} photos -> ${OUT}`)
