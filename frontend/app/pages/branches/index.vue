<script setup lang="ts">
import { branches, site } from '~/data/site'

const t = useT()
const n = useNum()
useHead({ title: () => t('আমাদের শাখা', 'Our Branches') })
</script>

<template>
  <div>
    <PageHero
      :crumbs="[{ label: t('আমাদের শাখা', 'Our Branches') }]"
      :title="t('ঢাকায় তিনটি শিশুবান্ধব শাখা', 'Three child-friendly branches in Dhaka')"
      :lead="t('মিরপুর-৭, শনির আখড়া ও বনশ্রী। প্রতিটি শাখা প্রতিদিন সকাল ১১টা থেকে সন্ধ্যা ৭টা পর্যন্ত খোলা; জানুয়ারি পর্যন্ত কোনো সাপ্তাহিক বন্ধ নেই।', 'Mirpur-7, Shonir Akhra and Banasree. Every branch is open daily 11 am – 7 pm, with no weekly holiday until January.')"
    />
    <section class="section">
      <div class="wrap space-y-20">
        <article v-for="(b, i) in branches" :key="b.slug" class="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <NuxtLinkLocale :to="`/branches/${b.slug}`" class="group grid grid-cols-3 grid-rows-2 gap-3" :class="i % 2 ? 'lg:order-2' : ''" :aria-label="t(b.name)">
            <div v-reveal="'clip'" class="col-span-2 row-span-2 overflow-hidden rounded-3xl"><Pic :name="b.cover" :alt="t(b.name)" sizes="(min-width:1024px) 400px, 62vw" class="aspect-[4/5] transition duration-[1.2s] group-hover:scale-105" /></div>
            <div v-for="p in b.photos.filter((x) => x !== b.cover).slice(0, 2)" :key="p" v-reveal="'clip'" class="overflow-hidden rounded-2xl"><Pic :name="p" :alt="t(b.name)" sizes="200px" class="aspect-square transition duration-[1.2s] group-hover:scale-110" /></div>
          </NuxtLinkLocale>
          <div>
            <div class="flex items-center gap-3">
              <h2 v-split class="h-section">{{ t(b.name) }}</h2>
              <span v-if="b.isNew" class="rounded-full bg-green px-3 py-1 text-[13px] font-bold text-white">{{ t('নতুন', 'New') }}</span>
            </div>
            <ul v-reveal class="mt-6 space-y-4 text-[16px]">
              <li data-stagger class="flex gap-4"><span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-mint text-teal"><AppIcon name="map" :size="19" /></span><span class="pt-1.5">{{ t(b.address) }}</span></li>
              <li data-stagger class="flex gap-4"><span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-mint text-teal"><AppIcon name="clock" :size="19" /></span><span class="pt-1.5">{{ t(site.hours) }} <span class="text-slate">({{ t(site.hoursNote) }})</span></span></li>
              <li data-stagger class="flex gap-4"><span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-mint text-teal"><AppIcon name="phone" :size="19" /></span><a :href="site.hotlineHref" class="pt-1.5 font-bold text-ink hover:text-teal">{{ n(site.hotlineDisplay) }}</a></li>
            </ul>
            <div v-reveal class="mt-8 flex flex-wrap gap-3">
              <NuxtLinkLocale :to="`/branches/${b.slug}`" class="btn-teal">{{ t('শাখার বিস্তারিত', 'Branch details') }} <AppIcon name="arrow" :size="18" /></NuxtLinkLocale>
              <a :href="b.mapUrl" target="_blank" rel="noopener" class="btn-line"><AppIcon name="directions" :size="17" /> {{ t('গুগল ম্যাপ', 'Google Maps') }}</a>
            </div>
          </div>
        </article>
      </div>
    </section>
    <CtaBand />
  </div>
</template>
