<script setup lang="ts">
import { gsap } from 'gsap'
import { SplitText } from 'gsap/SplitText'
import { site } from '~/data/site'
import type { L } from '~/composables/useLang'

// Animated hero slideshow with the clinic's own photos. Each slide: clip-path wipe in, slow Ken Burns zoom,
// headline rising word by word. Autoplays (7 s), pauses on hover/focus, swipeable, keyboard reachable.
const t = useT()
const n = useNum()
const ready = useState('ready', () => false)

const slides: { image: string; pos: string; label: L; title: L; text: L }[] = [
  { image: 'banasree-03', pos: 'center 45%', label: { bn: 'সাকিনা', en: 'Sakina' }, title: { bn: 'খৎনা মানেই সাকিনা', en: 'Circumcision means Sakina' }, text: { bn: 'বাংলাদেশের প্রথম শুধুমাত্র খৎনা নিয়ে কাজ করা বিশেষায়িত প্রতিষ্ঠান। আধুনিক চিকিৎসা, ইসলামী মূল্যবোধ ও মানবিকতার সমন্বয়ে।', en: 'Bangladesh’s first clinic dedicated only to circumcision, bringing together modern medicine, Islamic values and compassion.' } },
  { image: 'mirpur-04', pos: 'center 55%', label: { bn: '১০,০০০+ খৎনা', en: '10,000+ procedures' }, title: { bn: '১০,০০০+ সফল খৎনা, হাজারো পরিবারের আস্থা', en: '10,000+ circumcisions, trusted by thousands of families' }, text: { bn: '২০২০ সাল থেকে নবজাতক, শিশু, কিশোর ও প্রাপ্তবয়স্কদের বয়স ও প্রয়োজন অনুযায়ী নিরাপদ খৎনা সেবা।', en: 'Since 2020, safe circumcision for newborns, children, teenagers and adults, matched to each one’s age and needs.' } },
  { image: 'banasree-08', pos: 'center 50%', label: { bn: 'আধুনিক প্রযুক্তি', en: 'Modern technology' }, title: { bn: 'আধুনিক প্রযুক্তিতে নিরাপদ ও স্বস্তিদায়ক খৎনা', en: 'Safe, comfortable circumcision with modern technology' }, text: { bn: 'সেলাই ও ব্যান্ডেজ ছাড়া তুর্কি অ্যালিসক্ল্যাম্প ডিভাইস, আধুনিক ব্যথা নিয়ন্ত্রণ, আর ওটিতে বাবা-মা থাকেন সন্তানের পাশে।', en: 'The Turkish AlisKlamp device with no stitches or bandage, modern pain control, and parents beside their child in the theatre.' } },
  { image: 'mirpur-07', pos: 'center 50%', label: { bn: 'শিশুবান্ধব', en: 'Child-friendly' }, title: { bn: 'ভয় থেকে সাহসে', en: 'From fear to courage' }, text: { bn: 'আনন্দময় পরিবেশ, গল্পে গল্পে খৎনা আর সাহসের স্বীকৃতি। খৎনার দিনটি হোক জীবনের সুন্দর একটি স্মৃতি।', en: 'A happy space, stories instead of fear, and a reward for courage, so the day becomes a good memory.' } },
]

const DURATION = 7
const current = ref(0)
const paused = ref(false)
const root = ref<HTMLElement>()
const progress = ref<HTMLElement[]>([])
let progressTween: gsap.core.Tween | undefined
let kenBurns: gsap.core.Tween | undefined
let busy = false
const splits: SplitText[] = []
const reduce = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

const slideEl = (i: number) => root.value?.querySelectorAll<HTMLElement>('[data-slide]')[i]

const runProgress = () => {
  progressTween?.kill()
  progress.value.forEach((p, i) => gsap.set(p, { scaleX: i < current.value ? 1 : 0 }))
  const bar = progress.value[current.value]
  if (!bar) return
  progressTween = gsap.fromTo(bar, { scaleX: 0 }, { scaleX: 1, duration: DURATION, ease: 'none', onComplete: () => go(current.value + 1) })
  if (paused.value) progressTween.pause()
}

const textIn = (i: number, delay = 0) => {
  const el = slideEl(i)
  if (!el) return
  const h = el.querySelector('[data-title]') as HTMLElement
  splits[i]?.revert()
  const s = SplitText.create(h, { type: 'lines,words', mask: 'lines', linesClass: 'split-line' })
  splits[i] = s
  gsap.set(el.querySelectorAll('[data-text]'), { visibility: 'visible' })
  gsap.timeline({ delay })
    .fromTo(s.words, { yPercent: 115 }, { yPercent: 0, duration: 1.1, ease: 'expo.out', stagger: 0.05 })
    .fromTo(el.querySelectorAll('[data-fade]'), { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, ease: 'expo.out', stagger: 0.08 }, 0.35)
}

const zoom = (i: number) => {
  kenBurns?.kill()
  const img = slideEl(i)?.querySelector('img')
  if (!img || reduce()) return
  kenBurns = gsap.fromTo(img, { scale: 1.08 }, { scale: 1.18, duration: DURATION + 2, ease: 'none' })
}

const go = (target: number) => {
  if (busy) return
  const next = (target + slides.length) % slides.length
  if (next === current.value) return
  const from = slideEl(current.value)
  const to = slideEl(next)
  if (!from || !to) return
  busy = true
  const prev = current.value
  current.value = next
  if (reduce()) {
    gsap.set(from, { autoAlpha: 0, zIndex: 1 })
    gsap.set(to, { autoAlpha: 1, zIndex: 2, clipPath: 'none' })
    textIn(next)
    busy = false
    runProgress()
    return
  }
  gsap.set(to, { autoAlpha: 1, zIndex: 3 })
  gsap.set(from, { zIndex: 2 })
  gsap.timeline({ onComplete: () => { gsap.set(from, { autoAlpha: 0, zIndex: 1 }); gsap.set(to, { zIndex: 2 }); busy = false } })
    .to(from.querySelectorAll('[data-text]'), { y: -30, opacity: 0, duration: 0.45, ease: 'power2.in' }, 0)
    .fromTo(to, { clipPath: next > prev || (prev === slides.length - 1 && next === 0) ? 'inset(0% 0% 0% 100%)' : 'inset(0% 100% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.25, ease: 'expo.inOut' }, 0.1)
    .set(from.querySelectorAll('[data-text]'), { clearProps: 'all' })
  zoom(next)
  textIn(next, 0.75)
  runProgress()
}

const pause = (v: boolean) => {
  paused.value = v
  if (v) { progressTween?.pause(); kenBurns?.pause() } else { progressTween?.resume(); kenBurns?.resume() }
}

let x0 = 0
const touchStart = (e: TouchEvent) => { x0 = e.touches[0]!.clientX }
const touchEnd = (e: TouchEvent) => { const dx = e.changedTouches[0]!.clientX - x0; if (Math.abs(dx) > 50) go(current.value + (dx < 0 ? 1 : -1)) }

const start = () => {
  slides.forEach((_, i) => { const el = slideEl(i); if (el) gsap.set(el, { autoAlpha: i === 0 ? 1 : 0, zIndex: i === 0 ? 2 : 1 }) })
  zoom(0)
  if (!reduce()) gsap.fromTo(slideEl(0)!, { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.4, ease: 'expo.inOut' })
  textIn(0, reduce() ? 0 : 0.5)
  gsap.fromTo(root.value!.querySelectorAll('[data-ui]'), { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: 'expo.out', stagger: 0.1, delay: 0.9 })
  runProgress()
}

onMounted(() => {
  document.fonts.ready.then(() => {
    if (ready.value) start()
    else { const stop = watch(ready, (v) => { if (v) { stop(); start() } }) }
  })
})
onBeforeUnmount(() => { progressTween?.kill(); kenBurns?.kill(); splits.forEach((s) => s?.revert()) })
</script>

<template>
  <section
    ref="root" class="relative h-[calc(100svh-124px)] max-h-[820px] min-h-[560px] overflow-hidden bg-teal-night text-white"
    :aria-label="t('সাকিনা হেলথ সেন্টার: পরিচিতি', 'Sakina Health Center: introduction')" aria-roledescription="carousel"
    @mouseenter="pause(true)" @mouseleave="pause(false)" @focusin="pause(true)" @focusout="pause(false)"
    @touchstart.passive="touchStart" @touchend="touchEnd"
  >
    <div
      v-for="(s, i) in slides" :key="i" data-slide
      class="absolute inset-0" :class="i === 0 ? '' : 'invisible'"
      role="group" aria-roledescription="slide" :aria-label="`${n(i + 1)} / ${n(slides.length)}`" :aria-hidden="current !== i"
    >
      <div class="absolute inset-0 overflow-hidden">
        <Pic :name="s.image" :alt="t(s.title)" sizes="100vw" :eager="i === 0" :position="s.pos" />
      </div>
      <div class="absolute inset-0 bg-gradient-to-r from-teal-night/90 via-teal-night/45 to-transparent" />
      <div class="absolute inset-0 bg-gradient-to-t from-teal-night/70 via-transparent to-transparent" />
      <div class="wrap relative flex h-full flex-col justify-center pb-28 pt-10">
        <div class="max-w-[640px]">
          <component :is="i === 0 ? 'h1' : 'h2'" data-text data-title class="invisible font-head text-[36px] font-bold leading-[1.15] text-white sm:text-[52px] lg:text-[62px]">{{ t(s.title) }}</component>
          <p data-text data-fade class="invisible mt-5 max-w-[540px] text-[17px] leading-[1.75] text-white/90 sm:text-[19px]">{{ t(s.text) }}</p>
          <div data-text data-fade class="invisible mt-8 flex flex-wrap items-center gap-3">
            <NuxtLinkLocale to="/book" class="btn-white !px-7 !py-4 text-[16.5px]" :tabindex="current === i ? 0 : -1"><AppIcon name="calendar" :size="19" /> {{ t('অ্যাপয়েন্টমেন্ট নিন', 'Book Appointment') }}</NuxtLinkLocale>
            <NuxtLinkLocale to="/free-consultation" class="btn-line-light !px-7 !py-4 text-[16.5px]" :tabindex="current === i ? 0 : -1">{{ t('ফ্রি পরামর্শ', 'Free Consultation') }}</NuxtLinkLocale>
          </div>
        </div>
      </div>
    </div>

    <!-- controls -->
    <div class="pointer-events-none absolute inset-x-0 bottom-0 z-10">
      <div class="wrap pointer-events-auto flex items-end justify-between gap-6 pb-7">
        <ol class="grid flex-1 grid-cols-4 gap-3 sm:max-w-[620px]" data-ui>
          <li v-for="(s, i) in slides" :key="i">
            <button type="button" class="group w-full text-left" :aria-label="`${t('স্লাইড', 'Slide')} ${n(i + 1)}: ${t(s.label)}`" :aria-current="current === i ? 'true' : undefined" @click="go(i)">
              <span class="block h-[3px] overflow-hidden rounded-full bg-white/25">
                <span :ref="(el) => { if (el) progress[i] = el as HTMLElement }" class="block h-full origin-left scale-x-0 bg-white" />
              </span>
              <span class="mt-2.5 hidden truncate text-[13.5px] font-bold transition sm:block" :class="current === i ? 'text-white' : 'text-white/60 group-hover:text-white'">{{ t(s.label) }}</span>
            </button>
          </li>
        </ol>
        <div class="hidden items-center gap-3 md:flex" data-ui>
          <a :href="site.hotlineHref" class="mr-3 flex items-center gap-3 rounded-full bg-white/10 py-2 pl-2 pr-5 ring-1 ring-white/20 backdrop-blur transition hover:bg-white/20">
            <span class="pulse-ring relative flex h-10 w-10 items-center justify-center rounded-full bg-green text-green"><AppIcon name="phone" :size="18" class="text-white" /></span>
            <span class="leading-tight"><span class="block text-[12px] text-white/75">{{ t('আইপি হটলাইন', 'IP Hotline') }}</span><span class="font-bold">{{ n(site.hotlineDisplay) }}</span></span>
          </a>
          <button type="button" class="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 ring-1 ring-white/25 backdrop-blur transition hover:bg-white hover:text-teal" :aria-label="t('আগের স্লাইড', 'Previous slide')" @click="go(current - 1)"><AppIcon name="arrow" :size="19" class="rotate-180" /></button>
          <button type="button" class="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 ring-1 ring-white/25 backdrop-blur transition hover:bg-white hover:text-teal" :aria-label="t('পরের স্লাইড', 'Next slide')" @click="go(current + 1)"><AppIcon name="arrow" :size="19" /></button>
        </div>
      </div>
    </div>
  </section>
</template>
