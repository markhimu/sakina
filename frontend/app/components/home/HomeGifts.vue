<script setup lang="ts">
import { gsap } from 'gsap'
import { gifts } from '~/data/site'

// Two things the clinic is proud of: gifts for brave boys, and free circumcision for children without a father.
// The bicycle rolls in and its wheels turn with the scroll.
const root = ref<HTMLElement>()
let ctx: gsap.Context | undefined

onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  ctx = gsap.context(() => {
    const st = { trigger: '[data-bike]', start: 'top bottom', end: 'bottom top', scrub: 0.6 }
    gsap.fromTo('[data-bike]', { x: -140 }, { x: 60, ease: 'none', scrollTrigger: st })
    gsap.to('[data-wheel]', { rotation: 720, transformOrigin: '50% 50%', ease: 'none', scrollTrigger: st })
  }, root.value)
})
onBeforeUnmount(() => ctx?.revert())
</script>

<template>
  <section ref="root" class="py-24 lg:py-32">
    <div class="wrap grid gap-6 lg:grid-cols-2">
      <!-- gifts -->
      <div class="relative overflow-hidden rounded-[40px] bg-teal p-8 text-white pattern-stars sm:p-12">
        <h2 v-split class="text-[34px] text-white sm:text-[42px]">সাহসী বাবুর জন্য Special Gift</h2>
        <p class="mt-3 max-w-md text-[17px] text-white/80">Procedure শেষে বাবুর হাসি ফেরাতে আমাদের পক্ষ থেকে থাকে বিশেষ উপহার।</p>

        <svg data-bike class="mt-8 h-auto w-[260px] text-lime" viewBox="0 0 260 150" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <g data-wheel><circle cx="55" cy="100" r="42" /><path d="M55 58v84M13 100h84M25 70l60 60M85 70l-60 60" stroke-width="2" opacity=".6" /></g>
          <g data-wheel><circle cx="205" cy="100" r="42" /><path d="M205 58v84M163 100h84M175 70l60 60M235 70l-60 60" stroke-width="2" opacity=".6" /></g>
          <path d="M55 100l45-62h70l35 62M100 38L130 100h-75M170 38l-10-20h-18M130 100l40-62M92 24h26" stroke="#fff" />
        </svg>

        <ul v-reveal class="mt-8 grid gap-4 sm:grid-cols-3">
          <li v-for="g in gifts" :key="g.icon" data-stagger class="rounded-3xl bg-white/10 p-5 backdrop-blur-sm transition duration-500 hover:-translate-y-1.5 hover:bg-white/15">
            <AppIcon :name="g.icon" :size="30" class="text-lime" />
            <h3 class="mt-3 text-[19px] text-white">{{ g.title }}</h3>
            <p class="mt-1 text-[14.5px] leading-snug text-white/75">{{ g.text }}</p>
          </li>
        </ul>
      </div>

      <!-- free care -->
      <div class="relative grid overflow-hidden rounded-[40px] bg-mint sm:grid-cols-[1fr_.8fr] lg:grid-cols-1 xl:grid-cols-[1fr_.75fr]">
        <div class="relative z-10 p-8 sm:p-12">
          <h2 v-split class="text-[34px] sm:text-[42px]">যে শিশুর বাবা নেই, তার খৎনা সম্পূর্ণ ফ্রি</h2>
          <p v-reveal class="mt-4 text-[17px]">বাবা Paralysed বা শারীরিকভাবে অক্ষম হলে থাকে বিশেষ ছাড়। বছরে কয়েকবার প্রত্যন্ত অঞ্চল, রোহিঙ্গা ক্যাম্প, মাদ্রাসা ও স্কুলে আমরা Free Khatna Campaign করি।</p>
          <NuxtLink to="/free-consultation" class="btn-teal mt-8">Contact Us <AppIcon name="arrow" :size="18" /></NuxtLink>
        </div>
        <div class="relative min-h-[300px]">
          <div v-reveal="'clip'" class="absolute inset-0 sm:inset-y-6 sm:right-6 sm:rounded-[999px_999px_28px_28px] sm:overflow-hidden lg:inset-x-8 lg:bottom-8 lg:top-0 xl:inset-y-8 xl:left-0 xl:right-8">
            <Pic v-parallax="10" name="baby-hand" alt="বড়দের হাতে শিশুর ছোট্ট হাত" sizes="(min-width:1024px) 320px, 90vw" />
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
