<script setup lang="ts">
import { reasons } from '~/data/site'

// Sticky photo on the left, reasons as a quiet list on the right (not a grid of identical cards).
</script>

<template>
  <section class="relative bg-white pb-24 lg:pb-32">
    <div class="wrap grid gap-14 lg:grid-cols-[.9fr_1.1fr] lg:gap-20">
      <div class="lg:sticky lg:top-32 lg:self-start">
        <h2 v-split class="h-section">কেন হাজারো পরিবার Sakina-কে বেছে নেয়</h2>
        <div class="relative mt-10">
          <div v-reveal="'clip'" class="arch aspect-[5/6] max-w-[440px]">
            <Pic v-parallax="12" name="boy-smile" alt="হাসিখুশি একটি ছেলে" sizes="(min-width:1024px) 440px, 90vw" position="center" />
          </div>
          <div class="bob absolute -right-2 bottom-10 max-w-[230px] rounded-3xl bg-white p-5 shadow-[0_30px_60px_-30px_rgba(1,61,47,.5)] sm:right-6">
            <p class="font-head text-[18px] font-bold leading-snug text-ink">যেসব শিশুর বাবা নেই, তাদের খৎনা 100% Free</p>
            <NuxtLink to="/about" class="link-arrow mt-2 text-[14.5px]">Learn More <AppIcon name="arrow" :size="15" /></NuxtLink>
          </div>
        </div>
      </div>

      <ul v-reveal class="divide-y divide-line lg:pt-4">
        <li v-for="r in reasons" :key="r.icon" data-stagger class="group flex gap-6 py-8 first:pt-0">
          <span class="flex h-16 w-16 shrink-0 items-center justify-center rounded-[22px] bg-mint text-teal transition duration-500 group-hover:-rotate-6 group-hover:bg-teal group-hover:text-white">
            <AppIcon :name="r.icon" :size="28" />
          </span>
          <div>
            <h3 class="text-[24px]">{{ r.title }}</h3>
            <p class="mt-1.5 text-[16.5px]">{{ r.text }}</p>
          </div>
        </li>
      </ul>
    </div>
  </section>
</template>
