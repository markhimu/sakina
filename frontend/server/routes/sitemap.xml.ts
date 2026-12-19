// XML sitemap for both languages, prerendered at build time (see nitro.prerender.routes).
import { branches, doctors } from '../../app/data/site'
import { methods } from '../../app/data/methods'
import { posts } from '../../app/data/posts'

const BASE = 'https://sakinahealthcenter.com'

export default defineEventHandler((event) => {
  const paths = [
    '/', '/about', '/why-sakina', '/services', '/doctors', '/branches', '/reviews', '/gallery', '/blog', '/faq',
    '/book', '/free-consultation', '/contact', '/privacy', '/terms',
    ...methods.map((m) => `/services/${m.slug}`),
    ...doctors.map((d) => `/doctors/${d.slug}`),
    ...branches.map((b) => `/branches/${b.slug}`),
    ...posts.map((p) => `/blog/${p.slug}`),
  ]
  const url = (p: string) => {
    const bn = `${BASE}${p}`
    const en = `${BASE}/en${p === '/' ? '' : p}`
    const alt = `<xhtml:link rel="alternate" hreflang="bn" href="${bn}"/><xhtml:link rel="alternate" hreflang="en" href="${en}"/><xhtml:link rel="alternate" hreflang="x-default" href="${bn}"/>`
    return `<url><loc>${bn}</loc>${alt}</url><url><loc>${en}</loc>${alt}</url>`
  }
  setHeader(event, 'content-type', 'application/xml; charset=utf-8')
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${paths.map(url).join('')}</urlset>\n`
})
