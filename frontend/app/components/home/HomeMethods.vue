<script setup lang="ts">
import { gsap } from 'gsap'
import { methods, methodsIntro } from '~/data/methods'

// Desktop: the section pins and the three methods slide past horizontally. Phones / reduced motion: a vertical list.
const t = useT()
const section = ref<HTMLElement>()
const track = ref<HTMLElement>()
let mm: gsap.MatchMedia | undefined

onMounted(() => {
  mm = gsap.matchMedia()
  mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
    const el = track.value!
    const distance = () => el.scrollWidth - window.innerWidth
    const tween = gsap.to(el, {
      x: () => -distance(), ease: 'none',
      scrollTrigger: { trigger: section.value, start: 'top top', end: () => `+=${distance()}`, scrub: 0.8, pin: true, invalidateOnRefresh: true, anticipatePin: 1 },
    })
    gsap.utils.toArray<HTMLElement>('[data-m-img]').forEach((img) => {
      gsap.fromTo(img, { xPercent: -8 }, { xPercent: 8, ease: 'none', scrollTrigger: { trigger: img, containerAnimation: tween, start: 'left right', end: 'right left', scrub: true } })
    })
    gsap.to('[data-m-bar]', { scaleX: 1, ease: 'none', scrollTrigger: { trigger: section.value, start: 'top top', end: () => `+=${distance()}`, scrub: true } })
  })
})
onBeforeUnmount(() => mm?.revert())
</script>

<template>
  <section ref="section" class="relative overflow-hidden bg-teal text-white">
    <div class="absolute inset-0 pattern-stars" />
    <div ref="track" class="relative flex flex-col gap-12 py-20 lg:h-svh lg:w-max lg:flex-row lg:items-center lg:gap-0 lg:py-0">
      <div class="wrap lg:w-[42vw] lg:max-w-none lg:shrink-0 lg:pl-[max(2rem,calc((100vw-1240px)/2+2rem))] lg:pr-14">
        <h2 v-split class="h-section text-white">{{ t(methodsIntro.title) }}</h2>
        <p class="mt-5 max-w-md text-[17px] text-white/85">{{ t(methodsIntro.belief) }}</p>
        <NuxtLinkLocale to="/services" class="btn-white mt-8">{{ t('সব সেবা দেখুন', 'All services') }} <AppIcon name="arrow" :size="18" /></NuxtLinkLocale>
        <div class="mt-10 hidden items-center gap-4 lg:flex">
          <span class="relative h-[3px] w-40 overflow-hidden rounded-full bg-white/20"><span data-m-bar class="absolute inset-0 origin-left scale-x-0 bg-white" /></span>
          <span class="text-[14px] text-white/70">{{ t('স্ক্রল করুন', 'Keep scrolling') }}</span>
        </div>
      </div>

      <article v-for="m in methods" :key="m.slug" class="wrap lg:w-[min(76vw,1040px)] lg:max-w-none lg:shrink-0 lg:pr-10">
        <div class="grid items-center gap-8 rounded-[36px] bg-white p-6 text-body shadow-[0_40px_80px_-40px_rgba(0,0,0,.45)] sm:p-9 md:grid-cols-[.8fr_1fr] lg:gap-12">
          <div class="arch relative aspect-[4/5] w-full max-w-[320px]">
            <div data-m-img class="absolute inset-0 -mx-[10%]"><Pic :name="m.image" :alt="t(m.name)" sizes="(min-width:1024px) 340px, 80vw" /></div>
            <span v-if="m.mostUsed" class="absolute bottom-5 left-5 rounded-full bg-green px-3.5 py-1.5 text-[13px] font-bold text-white">{{ t('সর্বাধিক ব্যবহৃত', 'Most used') }}</span>
          </div>
          <div>
            <h3 class="text-[28px] sm:text-[34px]">{{ t(m.name) }}</h3>
            <p class="mt-2 font-bold text-teal">{{ t(m.tagline) }}</p>
            <p class="mt-3 text-[16px]">{{ t(m.summary) }}</p>
            <dl class="mt-6 grid grid-cols-3 gap-3 border-y border-line py-5">
              <div><dt class="text-[13px] text-slate">{{ t('সময়', 'Time') }}</dt><dd class="mt-1 font-head text-[16px] font-bold leading-tight text-ink">{{ t(m.time) }}</dd></div>
              <div><dt class="text-[13px] text-slate">{{ t('সেরে ওঠা', 'Recovery') }}</dt><dd class="mt-1 font-head text-[16px] font-bold leading-tight text-ink">{{ t(m.recovery) }}</dd></div>
              <div><dt class="text-[13px] text-slate">{{ t('উপযোগী', 'Best for') }}</dt><dd class="mt-1 font-head text-[16px] font-bold leading-tight text-ink">{{ t(m.bestFor) }}</dd></div>
            </dl>
            <NuxtLinkLocale :to="`/services/${m.slug}`" class="btn-line mt-6">{{ t('বিস্তারিত দেখুন', 'Learn more') }} <AppIcon name="arrow" :size="18" /></NuxtLinkLocale>
          </div>
        </div>
      </article>
      <div class="hidden w-[6vw] shrink-0 lg:block" />
    </div>
  </section>
</template>
