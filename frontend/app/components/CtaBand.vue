<script setup lang="ts">
// Closing call to action: appointment + free consultation + IP hotline.
import { site } from '~/data/site'

const t = useT()
const n = useNum()
</script>

<template>
  <section class="section">
    <div class="wrap">
      <div class="relative overflow-hidden rounded-[36px] bg-teal pattern-stars px-6 py-12 text-white sm:px-12 lg:px-16 lg:py-14">
        <Ribbon variant="hero" class="pointer-events-none absolute inset-0 h-full w-full opacity-50" light />
        <div class="relative grid items-center gap-10 lg:grid-cols-[1.35fr_.65fr]">
          <div>
            <h2 v-split class="h-section text-white">{{ t('খৎনা জীবনে একবারই হয়—সিদ্ধান্তটা হোক সচেতন।', 'It happens once in a lifetime. Decide with care.') }}</h2>
            <p class="mt-4 max-w-xl text-[17px] text-white/85">{{ t('বয়স, ওজন ও পছন্দের শাখা জানান। আমাদের টিম কল করে সময় ও পদ্ধতি নিশ্চিত করবে।', 'Tell us your child’s age, weight and preferred branch. Our team will call to confirm the time and method.') }}</p>
            <div class="mt-8 flex flex-wrap gap-3">
              <NuxtLinkLocale v-magnetic to="/book" class="btn-white"><AppIcon name="calendar" :size="18" /> {{ t('অ্যাপয়েন্টমেন্ট নিন', 'Book Appointment') }}</NuxtLinkLocale>
              <NuxtLinkLocale to="/free-consultation" class="btn-line-light">{{ t('ফ্রি পরামর্শ নিন', 'Free Consultation') }}</NuxtLinkLocale>
            </div>
          </div>
          <a :href="site.hotlineHref" class="group flex items-center gap-4 rounded-3xl bg-white/10 p-5 ring-1 ring-white/20 transition hover:bg-white/15">
            <span class="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-white text-teal"><AppIcon name="phone" :size="24" /></span>
            <span class="leading-tight">
              <span class="block text-[14px] text-white/75">{{ t('আইপি হটলাইন', 'IP Hotline') }}</span>
              <span class="mt-1 block font-head text-[26px] font-bold">{{ n(site.hotlineDisplay) }}</span>
              <span class="mt-1 block text-[13.5px] text-white/75">{{ t(site.hours) }}</span>
            </span>
          </a>
        </div>
      </div>
    </div>
  </section>
</template>
