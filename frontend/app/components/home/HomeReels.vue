<script setup lang="ts">
import { gsap } from 'gsap'
import { reels, site } from '~/data/site'

// Real reels from the clinic's Facebook page. The row drifts on its own and can be dragged or scrolled sideways.
const row = ref<HTMLElement>()
let raf = 0
let paused = false

onMounted(() => {
  const el = row.value
  if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  gsap.from(el.children, { y: 80, opacity: 0, rotate: 4, stagger: 0.08, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 85%', once: true } })
  const step = () => {
    if (!paused) {
      el.scrollLeft += 0.5
      if (el.scrollLeft >= el.scrollWidth / 2) el.scrollLeft -= el.scrollWidth / 2
    }
    raf = requestAnimationFrame(step)
  }
  raf = requestAnimationFrame(step)
})
onBeforeUnmount(() => cancelAnimationFrame(raf))

// drag to scroll on desktop
let startX = 0
let startLeft = 0
let dragging = false
const down = (e: PointerEvent) => { if (e.pointerType !== 'mouse') return; dragging = true; moved = false; startX = e.clientX; startLeft = row.value!.scrollLeft }
const move = (e: PointerEvent) => {
  if (!dragging) return
  if (Math.abs(e.clientX - startX) > 6) moved = true
  row.value!.scrollLeft = startLeft - (e.clientX - startX)
}
let moved = false
const up = () => { dragging = false }
const pause = (v: boolean) => { paused = v; if (!v) up() }
// a drag should not open the reel underneath
const guard = (e: MouseEvent) => { if (moved) { e.preventDefault(); moved = false } }
</script>

<template>
  <section class="overflow-hidden bg-teal-night py-24 text-white lg:py-32">
    <div class="wrap flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
      <div>
        <h2 v-split class="h-section text-white">আসল গল্প শুনুন</h2>
        <p class="mt-4 max-w-lg text-[17.5px] text-white/70">খৎনার দিন, Device খোলার দিন আর Gift পাওয়ার মুহূর্ত, আমাদের Facebook Reels থেকে।</p>
      </div>
      <div class="flex gap-3">
        <NuxtLink to="/videos" class="btn-white">All Videos</NuxtLink>
        <a :href="site.social.facebook" target="_blank" rel="noopener" class="btn-line-light"><AppIcon name="facebook" :size="18" /> Facebook Page</a>
      </div>
    </div>
    <div
      ref="row"
      class="no-scrollbar mt-14 flex cursor-grab gap-5 overflow-x-auto px-5 active:cursor-grabbing sm:px-8"
      @mouseenter="pause(true)" @mouseleave="pause(false)" @click.capture="guard"
      @pointerdown="down" @pointermove="move" @pointerup="up"
      @touchstart.passive="pause(true)" @dragstart.prevent
    >
      <div v-for="(r, i) in [...reels, ...reels]" :key="i" class="w-[230px] shrink-0 sm:w-[260px]" :aria-hidden="i >= reels.length">
        <ReelCard :reel="r" />
        <p class="mt-4 font-head text-[18px] font-semibold text-white/90">{{ r.title }}</p>
      </div>
    </div>
  </section>
</template>
