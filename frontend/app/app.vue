<script setup lang="ts">
import { gsap } from 'gsap'
import { site } from '~/data/site'

const route = useRoute()
useHead({ titleTemplate: (s) => (s ? `${s} | ${site.name}` : site.name) })
const pageKey = computed(() => route.path)

// Page change: a teal panel with a curved edge sweeps up over the old page and away from the new one.
const wipe = ref<HTMLElement>()
const reduce = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
const onLeave = (_el: Element, done: () => void) => {
  if (reduce() || !wipe.value) return done()
  gsap.timeline({ onComplete: done })
    .set(wipe.value, { yPercent: 100, display: 'block' })
    .to(wipe.value, { yPercent: 0, duration: 0.65, ease: 'expo.in' })
}
const onEnter = (_el: Element, done: () => void) => {
  if (reduce() || !wipe.value) return done()
  window.scrollTo(0, 0)
  gsap.timeline({ onComplete: done })
    .to(wipe.value, { yPercent: -100, duration: 0.85, ease: 'expo.out', delay: 0.05 })
    .set(wipe.value, { display: 'none' })
}
const transition = { name: 'wipe', mode: 'out-in' as const, css: false, onLeave, onEnter }
</script>

<template>
  <div>
    <NuxtRouteAnnouncer />
    <SitePreloader />
    <SiteHeader />
    <main class="pt-[124px]">
      <NuxtPage :page-key="pageKey" :transition="transition" />
    </main>
    <SiteFooter />
    <FloatingActions />
    <div ref="wipe" class="pointer-events-none fixed inset-0 z-[90] hidden" aria-hidden="true">
      <div class="absolute inset-x-0 -top-[12vh] h-[12vh] rounded-t-[50%] bg-teal-deep" />
      <div class="absolute inset-0 flex items-center justify-center bg-teal-deep pattern-stars">
        <img src="/images/logo-mark-white.png" alt="" width="202" height="200" class="h-16 w-auto opacity-90">
      </div>
      <div class="absolute inset-x-0 -bottom-[12vh] h-[12vh] rounded-b-[50%] bg-teal-deep" />
    </div>
  </div>
</template>
