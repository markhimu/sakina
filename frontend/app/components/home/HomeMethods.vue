<script setup lang="ts">
import { gsap } from 'gsap'
import { methods } from '~/data/site'

// Desktop: the section pins and the three methods slide past horizontally.
// Phones and reduced motion: a plain vertical list.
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
    // each photo counter-moves inside its arch while the track slides
    gsap.utils.toArray<HTMLElement>('[data-m-img]').forEach((img) => {
      gsap.fromTo(img, { xPercent: -8 }, { xPercent: 8, ease: 'none', scrollTrigger: { trigger: img, containerAnimation: tween, start: 'left right', end: 'right left', scrub: true } })
    })
    gsap.to('[data-m-bar]', { scaleX: 1, ease: 'none', scrollTrigger: { trigger: section.value, start: 'top top', end: () => `+=${distance()}`, scrub: true } })
  })
})
onBeforeUnmount(() => mm?.revert())
</script>

<template>
  <section ref="section" class="relative overflow-hidden bg-teal-night text-white">
    <div class="absolute inset-0 pattern-stars" />
    <div ref="track" class="relative flex flex-col gap-16 py-24 lg:h-svh lg:w-max lg:flex-row lg:items-center lg:gap-0 lg:py-0">
      <!-- intro panel -->
      <div class="wrap lg:w-[44vw] lg:max-w-none lg:shrink-0 lg:pl-[max(2rem,calc((100vw-1260px)/2+2rem))] lg:pr-16">
        <h2 v-split class="h-section text-white">তিনটি Modern Device Method, প্রতিটি বয়সের জন্য</h2>
        <p class="mt-5 max-w-md text-[18px] text-white/75">প্রতিটি Method Internationally Recognised। বাবুর বয়স, ওজন ও শারীরিক অবস্থা দেখে ডাক্তার ঠিক করেন কোনটি সবচেয়ে উপযোগী।</p>
        <div class="mt-10 hidden items-center gap-4 lg:flex">
          <span class="relative h-[3px] w-40 overflow-hidden rounded-full bg-white/15"><span data-m-bar class="absolute inset-0 origin-left scale-x-0 bg-lime" /></span>
          <span class="text-[14px] text-white/60">Keep scrolling</span>
        </div>
      </div>

      <!-- method panels -->
      <article v-for="m in methods" :key="m.slug" class="wrap lg:w-[min(78vw,1080px)] lg:max-w-none lg:shrink-0 lg:pr-10">
        <div class="grid items-center gap-8 rounded-[40px] bg-white/[.04] p-6 ring-1 ring-white/10 backdrop-blur-sm sm:p-10 md:grid-cols-[.8fr_1fr] lg:gap-12">
          <div class="arch relative aspect-[4/5] w-full max-w-[340px]">
            <div data-m-img class="absolute inset-0 -mx-[10%]"><Pic :name="m.image" :alt="m.name" sizes="(min-width:1024px) 360px, 80vw" /></div>
          </div>
          <div>
            <h3 class="text-[32px] text-white sm:text-[40px]">{{ m.name }}</h3>
            <p class="mt-3 text-[17.5px] text-white/75">{{ m.short }}</p>
            <dl class="mt-7 grid grid-cols-3 gap-4 border-y border-white/10 py-5">
              <div><dt class="text-[13px] text-white/55">Duration</dt><dd class="mt-1 font-head text-[17px] font-semibold leading-tight text-lime">{{ m.time }}</dd></div>
              <div><dt class="text-[13px] text-white/55">Recovery</dt><dd class="mt-1 font-head text-[17px] font-semibold leading-tight text-lime">{{ m.recovery }}</dd></div>
              <div><dt class="text-[13px] text-white/55">Best For</dt><dd class="mt-1 font-head text-[17px] font-semibold leading-tight text-lime">{{ m.bestFor }}</dd></div>
            </dl>
            <ul class="mt-6 space-y-2.5">
              <li v-for="(p, k) in m.points" :key="k" class="flex items-center gap-3 text-[16.5px]">
                <span class="flex h-6 w-6 items-center justify-center rounded-full bg-green/20 text-lime"><AppIcon name="check" :size="15" /></span>{{ p }}
              </li>
            </ul>
            <NuxtLink :to="`/services/${m.slug}`" class="btn-line-light mt-8">View Method <AppIcon name="arrow" :size="18" /></NuxtLink>
          </div>
        </div>
      </article>
      <div class="hidden w-[8vw] shrink-0 lg:block" />
    </div>
  </section>
</template>
