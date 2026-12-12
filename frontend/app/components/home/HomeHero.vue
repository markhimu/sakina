<script setup lang="ts">
import { gsap } from 'gsap'
import { SplitText } from 'gsap/SplitText'
import { site } from '~/data/site'
const n = useNum()
const ready = useState('ready', () => false)
const root = ref<HTMLElement>()
let ctx: gsap.Context | undefined
let split: SplitText | undefined
let played = false

const play = () => {
  const el = root.value
  if (!el || played) return
  played = true
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    el.querySelectorAll<HTMLElement>('[data-h]').forEach((x) => { x.style.opacity = '1' })
    return
  }
  ctx = gsap.context(() => {
    const h1 = el.querySelector('h1')!
    split = SplitText.create(h1, { type: 'lines,words', mask: 'lines', linesClass: 'split-line' })
    gsap.set('[data-h]', { opacity: 1 })
    const tl = gsap.timeline({ defaults: { ease: 'expo.out' } })
    tl.fromTo(split.words, { yPercent: 120, rotate: 5 }, { yPercent: 0, rotate: 0, duration: 1.3, stagger: 0.06 })
      .fromTo('[data-h-lead]', { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 1.1 }, 0.45)
      .fromTo('[data-h-cta] > *', { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 1, stagger: 0.1 }, 0.6)
      .fromTo('[data-h-arch]', { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.8, ease: 'expo.inOut', clearProps: 'clipPath' }, 0.1)
      .fromTo('[data-h-arch] img', { scale: 1.35 }, { scale: 1, duration: 2.2, ease: 'expo.out' }, 0.4)
      .fromTo('[data-h-circle]', { scale: 0, rotate: -40 }, { scale: 1, rotate: 0, duration: 1.4, ease: 'back.out(1.6)' }, 0.9)
      .fromTo('[data-h-card]', { y: 50, opacity: 0, scale: 0.85 }, { y: 0, opacity: 1, scale: 1, duration: 1.2, stagger: 0.15, ease: 'back.out(1.5)', clearProps: 'transform' }, 1.1)
      .fromTo('[data-h-badge]', { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 1, ease: 'back.out(2)' }, 1.3)
    // the 15-minute ring fills
    tl.fromTo('[data-h-ring]', { strokeDashoffset: 176 }, { strokeDashoffset: 44, duration: 1.6, ease: 'power3.inOut' }, 1.5)

    // pointer parallax on the photo stack
    if (window.matchMedia('(hover: hover)').matches) {
      const layers = gsap.utils.toArray<HTMLElement>('[data-depth]')
      const movers = layers.map((l) => ({ d: Number(l.dataset.depth), x: gsap.quickTo(l, 'x', { duration: 1.2, ease: 'power3.out' }), y: gsap.quickTo(l, 'y', { duration: 1.2, ease: 'power3.out' }) }))
      const onMove = (e: PointerEvent) => {
        const cx = e.clientX / window.innerWidth - 0.5
        const cy = e.clientY / window.innerHeight - 0.5
        movers.forEach((m) => { m.x(cx * m.d); m.y(cy * m.d) })
      }
      el.addEventListener('pointermove', onMove)
      ctx?.add(() => () => el.removeEventListener('pointermove', onMove))
    }

    // photo stack drifts as the hero scrolls away
    gsap.to('[data-h-stack]', { yPercent: 12, ease: 'none', scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true } })
  }, el)
}

onMounted(() => {
  document.fonts.ready.then(() => {
    if (ready.value) play()
    else { const stop = watch(ready, (v) => { if (v) { stop(); play() } }) }
  })
})
onBeforeUnmount(() => { split?.revert(); ctx?.revert() })

</script>

<template>
  <section ref="root" class="relative overflow-hidden bg-gradient-to-b from-white via-mint/60 to-white">
    <Ribbon variant="hero" class="pointer-events-none absolute inset-0 h-full w-full" :delay="0.6" />
    <div class="pointer-events-none absolute -right-40 -top-40 h-[560px] w-[560px] rounded-full bg-lime/20 blur-3xl" />

    <div class="wrap relative grid items-center gap-14 pb-20 pt-10 lg:min-h-[calc(100svh-124px)] lg:grid-cols-[1.05fr_.95fr] lg:pb-24 lg:pt-6">
      <div>
        <h1 data-h class="h-display max-w-[640px]">
          খৎনার দিনটা হোক প্রশান্তির, ভয়ের নয়।
        </h1>
        <p data-h data-h-lead class="lead mt-6 max-w-[560px]">
          সাকিনা বাংলাদেশের প্রথম শুধুমাত্র খৎনা সেবা প্রতিষ্ঠান। Bloodless, Stitch-Free Modern Device Method, অভিজ্ঞ MBBS ডাক্তারের হাতে। 6 বছরে 7,000-এর বেশি পরিবারের আস্থা।
        </p>
        <div data-h data-h-cta class="mt-9 flex flex-wrap items-center gap-4">
          <NuxtLink v-magnetic to="/book" class="btn-teal !px-8 !py-4 text-[18px]">
            <AppIcon name="calendar" :size="20" /> Book Appointment
          </NuxtLink>
          <a :href="site.phoneHref" class="group flex items-center gap-3 rounded-full py-2 pl-2 pr-5 transition-colors hover:bg-mint">
            <span class="pulse-ring relative flex h-12 w-12 items-center justify-center rounded-full bg-green text-green"><AppIcon name="phone" :size="21" class="text-white" /></span>
            <span class="leading-tight">
              <span class="block text-[13.5px] text-slate">Free Consultation-এর জন্য কল করুন</span>
              <span class="font-head text-[20px] font-bold text-ink group-hover:text-teal">{{ n(site.phone) }}</span>
            </span>
          </a>
        </div>
      </div>

      <!-- photo stack -->
      <div data-h-stack class="relative mx-auto w-full max-w-[520px]">
        <div data-depth="18" class="relative ml-auto w-[88%] sm:w-[78%]">
          <div data-h-arch class="arch aspect-[4/5] shadow-[0_50px_90px_-40px_rgba(1,61,47,.6)]">
            <Pic name="father-lift" alt="বাবার হাতে হাসিখুশি শিশু" sizes="(min-width:1024px) 420px, 80vw" eager position="center 30%" />
          </div>
        </div>

        <div data-depth="-26" class="absolute -left-1 bottom-4 w-[34%] sm:-left-6 sm:bottom-6 sm:w-[42%]">
          <div data-h-circle class="aspect-square overflow-hidden rounded-full border-[6px] border-white shadow-2xl">
            <Pic name="mother-baby" alt="মায়ের কোলে হাসিখুশি শিশু" sizes="220px" eager position="center 35%" />
          </div>
        </div>

        <!-- 15 minute ring card -->
        <div data-depth="34" class="absolute -left-4 top-10 hidden sm:-left-10 sm:block">
          <div data-h-card class="bob flex items-center gap-3 rounded-3xl bg-white/95 p-3 pr-5 shadow-[0_24px_50px_-20px_rgba(1,61,47,.45)] backdrop-blur">
            <svg width="64" height="64" viewBox="0 0 64 64" aria-hidden="true">
              <circle cx="32" cy="32" r="28" fill="none" stroke="#edf6f0" stroke-width="6" />
              <circle data-h-ring cx="32" cy="32" r="28" fill="none" stroke="#038161" stroke-width="6" stroke-linecap="round" stroke-dasharray="176" stroke-dashoffset="44" transform="rotate(-90 32 32)" />
              <text x="32" y="38" text-anchor="middle" class="fill-ink font-head text-[17px] font-bold">{{ n(15) }}</text>
            </svg>
            <span class="leading-tight">
              <strong class="block font-head text-[17px] text-ink">মিনিটেই শেষ</strong>
              <span class="text-[13.5px] text-slate">AlisKlamp Method</span>
            </span>
          </div>
        </div>

        <!-- families card -->
        <div data-depth="-14" class="absolute -right-2 bottom-24 hidden sm:-right-8 sm:block">
          <div data-h-card class="bob-slow rounded-3xl bg-teal px-5 py-4 text-white shadow-[0_24px_50px_-20px_rgba(1,61,47,.7)]">
            <p class="font-head text-[32px] font-extrabold leading-none">{{ n('7,000') }}+</p>
            <p class="mt-1 text-[14px] text-white/80">সফল খৎনা, 2020 থেকে</p>
          </div>
        </div>

        <!-- spinning badge -->
        <div data-depth="22" class="absolute right-[2%] -top-4 scale-75 sm:right-[6%] sm:scale-100">
          <div data-h-badge class="relative flex h-28 w-28 items-center justify-center rounded-full bg-white shadow-xl">
            <svg class="spin-slow absolute inset-0" viewBox="0 0 112 112" aria-hidden="true">
              <defs><path id="hero-circle" d="M56 56m-42 0a42 42 0 1 1 84 0a42 42 0 1 1-84 0" /></defs>
              <text class="fill-teal font-head text-[10px] font-semibold" textLength="262" lengthAdjust="spacing">
                <textPath href="#hero-circle" textLength="262" lengthAdjust="spacing">SAKINA HEALTH CENTER • SUNNAH KHATNA •</textPath>
              </text>
            </svg>
            <img src="/images/logo-mark-teal.png" alt="" width="202" height="200" class="h-11 w-auto">
          </div>
        </div>
      </div>
    </div>

    <!-- scroll cue -->
    <div class="pointer-events-none absolute bottom-6 left-1/2 hidden -translate-x-1/2 lg:block" aria-hidden="true">
      <div class="flex h-11 w-7 justify-center rounded-full border-2 border-teal/30 pt-2">
        <span class="h-2 w-1 animate-bounce rounded-full bg-teal" />
      </div>
    </div>
  </section>
</template>
