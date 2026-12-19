<script setup lang="ts">
import { branches, site } from '~/data/site'

const t = useT()
</script>

<template>
  <section class="section border-t border-line">
    <div class="wrap">
      <div class="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div class="max-w-2xl">
          <h2 v-split class="h-section">{{ t('ঢাকায় আমাদের তিনটি শাখা', 'Our three branches in Dhaka') }}</h2>
          <p v-reveal class="lead mt-4">{{ t('প্রতিটি শাখা শিশুবান্ধবভাবে সাজানো। প্রতিদিন সকাল ১১টা থেকে সন্ধ্যা ৭টা পর্যন্ত খোলা; জানুয়ারি পর্যন্ত কোনো সাপ্তাহিক বন্ধ নেই।', 'Every branch is designed for children. Open daily 11 am – 7 pm, with no weekly holiday until January.') }}</p>
        </div>
        <NuxtLinkLocale v-reveal to="/branches" class="btn-line shrink-0">{{ t('সব শাখা', 'All branches') }} <AppIcon name="arrow" :size="18" /></NuxtLinkLocale>
      </div>
      <div v-reveal class="mt-12 grid gap-6 md:grid-cols-3">
        <article v-for="b in branches" :key="b.slug" data-stagger class="group flex flex-col overflow-hidden rounded-3xl border border-line bg-white transition duration-500 hover:border-teal/40 hover:shadow-[0_30px_60px_-40px_rgba(3,129,97,.6)]">
          <NuxtLinkLocale :to="`/branches/${b.slug}`" class="relative block aspect-[4/3] overflow-hidden">
            <Pic :name="b.cover" :alt="t(b.name)" sizes="(min-width:768px) 400px, 92vw" class="transition duration-[1.2s] ease-(--ease-out-soft) group-hover:scale-110" />
            <span v-if="b.isNew" class="absolute left-4 top-4 rounded-full bg-green px-3 py-1 text-[13px] font-bold text-white">{{ t('নতুন শাখা', 'New branch') }}</span>
            <span class="absolute bottom-4 right-4 flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-[13px] font-bold text-teal"><AppIcon name="image" :size="15" /> {{ useNum()(b.photos.length) }}</span>
          </NuxtLinkLocale>
          <div class="flex flex-1 flex-col p-6">
            <h3 class="text-[22px]">{{ t(b.name) }}</h3>
            <p class="mt-2 flex gap-2 text-[15px]"><AppIcon name="map" :size="18" class="mt-1 shrink-0 text-teal" />{{ t(b.address) }}</p>
            <p class="mt-2 flex gap-2 text-[15px]"><AppIcon name="clock" :size="18" class="mt-1 shrink-0 text-teal" />{{ t(site.hours) }}</p>
            <div class="mt-auto flex flex-wrap gap-2 pt-5">
              <NuxtLinkLocale :to="`/branches/${b.slug}`" class="btn-teal !px-5 !py-3 text-[14.5px]">{{ t('বিস্তারিত', 'Details') }}</NuxtLinkLocale>
              <a :href="b.mapUrl" target="_blank" rel="noopener" class="btn-line !px-5 !py-3 text-[14.5px]"><AppIcon name="directions" :size="16" /> {{ t('ম্যাপ', 'Map') }}</a>
            </div>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
