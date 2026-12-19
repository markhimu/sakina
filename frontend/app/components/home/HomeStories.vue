<script setup lang="ts">
import { gsap } from 'gsap'
import { reels, site, stats } from '~/data/site'

// Real parents' experiences: the clinic's own reels, plus links to read and write reviews on Google / Facebook.
const t = useT()
const n = useNum()
const row = ref<HTMLElement>()
let raf = 0
let paused = false

onMounted(() => {
  const el = row.value
  if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  gsap.from(el.children, { y: 70, opacity: 0, stagger: 0.07, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 85%', once: true } })
  const step = () => {
    if (!paused) {
      el.scrollLeft += 0.45
      if (el.scrollLeft >= el.scrollWidth / 2) el.scrollLeft -= el.scrollWidth / 2
    }
    raf = requestAnimationFrame(step)
  }
  raf = requestAnimationFrame(step)
})
onBeforeUnmount(() => cancelAnimationFrame(raf))
const pause = (v: boolean) => { paused = v }
</script>

<template>
  <section class="section overflow-hidden bg-mint/60">
    <div class="wrap flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
      <div class="max-w-2xl">
        <h2 v-split class="h-section">{{ t('অভিভাবকদের নিজেদের অভিজ্ঞতা', 'Parents, in their own words') }}</h2>
        <p class="lead mt-4">{{ t(`আমাদের কাছে ${n(stats.videos)}-এরও বেশি অভিভাবকের নিজস্ব ভিডিও আছে। যেকোনো শুক্রবার সেন্টারে এসে সরাসরি অভিভাবক ও শিশুদের সাথে কথা বলতেও পারেন।`, `We have more than ${n(stats.videos)} videos recorded by parents themselves. You can also visit on any Friday and meet families in person.`) }}</p>
      </div>
      <div class="flex flex-wrap gap-3">
        <NuxtLinkLocale to="/reviews" class="btn-teal">{{ t('সব মতামত', 'All reviews') }}</NuxtLinkLocale>
        <a :href="site.social.facebook" target="_blank" rel="noopener" class="btn-line"><AppIcon name="facebook" :size="18" /> {{ t('ফেসবুক রিভিউ', 'Facebook reviews') }}</a>
      </div>
    </div>
    <div
      ref="row" class="no-scrollbar mt-12 flex gap-5 overflow-x-auto px-5 sm:px-8"
      @mouseenter="pause(true)" @mouseleave="pause(false)" @touchstart.passive="pause(true)" @focusin="pause(true)"
    >
      <div v-for="(r, i) in [...reels, ...reels]" :key="i" class="w-[220px] shrink-0 sm:w-[250px]" :aria-hidden="i >= reels.length">
        <ReelCard :reel="r" show-cat />
        <p class="mt-3 font-head text-[16.5px] font-bold text-ink">{{ t(r.title) }}</p>
      </div>
    </div>
  </section>
</template>
