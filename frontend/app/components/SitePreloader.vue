<script setup lang="ts">
import { gsap } from 'gsap'

// First-load intro: the logo mark grows inside a drawn ring, the wordmark rises, then the panel lifts away.
const ready = useState('ready', () => false)
const root = ref<HTMLElement>()
const done = ref(false)

onMounted(() => {
  const el = root.value!
  const finish = () => { ready.value = true; done.value = true }
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || sessionStorage.getItem('sakina-intro')) {
    finish()
    return
  }
  sessionStorage.setItem('sakina-intro', '1')
  const ring = el.querySelector<SVGCircleElement>('circle')!
  const len = ring.getTotalLength()
  gsap.set(ring, { strokeDasharray: len, strokeDashoffset: len })
  gsap.timeline({ onComplete: finish })
    .to(ring, { strokeDashoffset: 0, duration: 1.1, ease: 'power2.inOut' })
    .from('[data-pl-mark]', { scale: 0.4, opacity: 0, rotate: -25, duration: 1, ease: 'back.out(1.8)' }, 0.15)
    .from('[data-pl-word]', { yPercent: 100, opacity: 0, duration: 0.8, ease: 'expo.out' }, 0.6)
    .to('[data-pl-inner]', { scale: 0.9, opacity: 0, duration: 0.5, ease: 'power2.in' }, 1.55)
    .to(el, { yPercent: -100, duration: 1, ease: 'expo.inOut' }, 1.8)
    .add(() => { ready.value = true }, 2.15)
})
</script>

<template>
  <div v-if="!done" ref="root" class="preloader fixed inset-0 z-[100] flex items-center justify-center bg-white" aria-hidden="true">
    <div data-pl-inner class="flex flex-col items-center gap-6">
      <div class="relative flex h-36 w-36 items-center justify-center">
        <svg class="absolute inset-0 -rotate-90" viewBox="0 0 144 144" fill="none">
          <circle cx="72" cy="72" r="68" stroke="#57bb6f" stroke-width="2" />
        </svg>
        <img data-pl-mark src="/images/logo-mark-teal.png" alt="" width="202" height="200" class="h-20 w-auto">
      </div>
      <div class="overflow-hidden">
        <img data-pl-word src="/images/logo-word-teal.png" alt="" width="451" height="140" class="h-12 w-auto">
      </div>
    </div>
    <span class="absolute inset-x-0 bottom-0 h-24 translate-y-full rounded-b-[50%] bg-white" />
  </div>
</template>

<style scoped>
/* Without JavaScript the intro never runs, so never show it. */
:global(html:not(.js)) .preloader { display: none; }
</style>
