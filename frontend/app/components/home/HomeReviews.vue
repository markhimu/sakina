<script setup lang="ts">
import { gsap } from 'gsap'
import { reviews } from '~/data/site'

// Stacked review cards: the front card flies off and goes to the back. Auto-advances, pauses on hover.
const order = ref(reviews.map((_, i) => i))
const stack = ref<HTMLElement>()
let timer: ReturnType<typeof setInterval> | undefined
let busy = false

const next = () => {
  if (busy || !stack.value) return
  busy = true
  const front = stack.value.querySelector<HTMLElement>('[data-front]')
  if (!front || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    order.value = [...order.value.slice(1), order.value[0]!]
    busy = false
    return
  }
  gsap.to(front, {
    x: 120, rotate: 8, opacity: 0, duration: 0.55, ease: 'power3.in',
    onComplete: () => {
      order.value = [...order.value.slice(1), order.value[0]!]
      gsap.set(front, { clearProps: 'all' })
      busy = false
    },
  })
}
const start = () => { stop(); timer = setInterval(next, 5500) }
const stop = () => { if (timer) clearInterval(timer) }
onMounted(start)
onBeforeUnmount(stop)
</script>

<template>
  <section class="relative overflow-hidden bg-mint py-24 lg:py-32">
    <div class="absolute inset-0 pattern-stars-teal" />
    <div class="wrap relative grid items-center gap-16 lg:grid-cols-[1fr_1fr]">
      <div>
        <h2 v-split class="h-section">Parents’ Voices: অভিভাবকরাই বলুন</h2>
        <p v-reveal class="lead mt-5 max-w-md">ভয় আর দুশ্চিন্তা নিয়ে এসেছিলেন, ফিরে গেছেন হাসিমুখে। তাঁদের অভিজ্ঞতা তাঁদের ভাষাতেই।</p>
        <div v-reveal class="mt-8 flex items-center gap-3">
          <button type="button" class="btn-teal" @click="next(); start()">Next Story <AppIcon name="arrow" :size="18" /></button>
          <NuxtLink to="/reviews" class="btn-line">All Reviews</NuxtLink>
        </div>
      </div>
      <div ref="stack" class="relative mx-auto h-[400px] w-full max-w-[480px] sm:h-[360px]" @mouseenter="stop" @mouseleave="start">
        <div
          v-for="(idx, pos) in order" :key="idx"
          :data-front="pos === 0 ? '' : undefined"
          class="absolute inset-0 transition-[transform,opacity] duration-700 ease-(--ease-out-soft)"
          :style="{ transform: `translateY(${pos * 16}px) scale(${1 - pos * 0.05}) rotate(${pos === 0 ? 0 : (pos % 2 ? -2.5 : 2.5)}deg)`, zIndex: 10 - pos, opacity: pos > 2 ? 0 : 1 }"
          :aria-hidden="pos !== 0"
        >
          <ReviewCard :review="reviews[idx]!" />
        </div>
      </div>
    </div>
  </section>
</template>
