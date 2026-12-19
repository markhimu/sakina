<script setup lang="ts">
import { story, mission, vision, logoPhilosophy, future, meaning } from '~/data/about'
import { stats } from '~/data/site'

const t = useT()
useHead({ title: () => t('আমাদের সম্পর্কে', 'About Us') })
</script>

<template>
  <div>
    <PageHero
      :crumbs="[{ label: t('আমাদের সম্পর্কে', 'About Us') }]"
      :title="t(story.title)"
      :lead="t(story.lead)"
      image="mirpur-03"
    />

    <!-- the journey -->
    <section class="section">
      <div class="wrap grid gap-14 lg:grid-cols-[.9fr_1.1fr] lg:gap-20">
        <div class="lg:sticky lg:top-32 lg:self-start">
          <h2 v-split class="h-section">{{ t('লালবাগের ছোট্ট উদ্যোগ থেকে হাজারো পরিবারের আস্থা', 'From a small start in Lalbagh to the trust of thousands') }}</h2>
          <div v-reveal class="mt-8 rounded-3xl border border-line p-6">
            <h3 class="text-[19px]">{{ t(meaning.title) }}</h3>
            <p class="mt-2 text-[15.5px]">{{ t(meaning.text) }}</p>
          </div>
          <NuxtLinkLocale v-reveal to="/blog/sakina-journey" class="link-arrow mt-6">{{ t('পুরো গল্পটি পড়ুন', 'Read the full story') }} <AppIcon name="arrow" :size="17" /></NuxtLinkLocale>
        </div>
        <ol class="relative border-l-2 border-line pl-10">
          <li v-for="(c, i) in story.chapters" :key="i" v-reveal class="relative pb-12 last:pb-0">
            <span class="absolute -left-[51px] top-1 h-5 w-5 rounded-full border-4 border-white bg-teal shadow" />
            <p class="font-head text-[30px] font-bold leading-none text-teal">{{ typeof c.year === 'string' ? useNum()(c.year) : t(c.year) }}</p>
            <h3 class="mt-2 text-[21px]">{{ t(c.title) }}</h3>
            <p class="mt-1.5 text-[16px]">{{ t(c.text) }}</p>
          </li>
        </ol>
      </div>
    </section>

    <!-- mission & vision -->
    <section class="section relative overflow-hidden bg-teal text-white">
      <div class="absolute inset-0 pattern-stars" />
      <div class="wrap relative grid gap-6 lg:grid-cols-2">
        <div v-reveal class="rounded-[32px] bg-white/10 p-8 ring-1 ring-white/20 sm:p-11">
          <AppIcon name="heart" :size="36" class="text-lime" />
          <h2 class="mt-5 text-[30px] text-white">{{ t('আমাদের লক্ষ্য', 'Our mission') }}</h2>
          <p class="mt-4 text-[17px] leading-[1.9] text-white/85">{{ t(mission) }}</p>
        </div>
        <div v-reveal="{ delay: 0.15 }" class="rounded-[32px] bg-white p-8 text-body sm:p-11">
          <AppIcon name="sparkle" :size="36" class="text-teal" />
          <h2 class="mt-5 text-[30px]">{{ t('আমাদের স্বপ্ন', 'Our vision') }}</h2>
          <p class="mt-4 text-[17px] leading-[1.9]">{{ t(vision) }}</p>
        </div>
      </div>
    </section>

    <!-- logo & surroundings -->
    <section class="section">
      <div class="wrap grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div v-reveal="'clip'" class="grid grid-cols-2 gap-4">
          <div class="arch aspect-[3/4]"><Pic name="banasree-02" :alt="t('বনশ্রী শাখার শিশুবান্ধব অপেক্ষার স্থান', 'Child-friendly waiting area, Banasree')" sizes="(min-width:1024px) 280px, 45vw" /></div>
          <div class="arch mt-12 aspect-[3/4]"><Pic name="mirpur-07" :alt="t('মিরপুর শাখার খেলার জায়গা', 'Play area, Mirpur')" sizes="(min-width:1024px) 280px, 45vw" /></div>
        </div>
        <div>
          <img src="/images/logo-mark-teal.png" alt="" width="202" height="200" class="h-16 w-auto">
          <h2 v-split class="h-section mt-6">{{ t(logoPhilosophy.title) }}</h2>
          <p v-reveal class="lead mt-5">{{ t(logoPhilosophy.text) }}</p>
          <div v-reveal class="mt-10 grid grid-cols-3 gap-4 border-t border-line pt-8">
            <div><p class="font-head text-[34px] font-bold text-teal"><CountUp :to="stats.circumcisions" suffix="+" /></p><p class="text-[14.5px]">{{ t('সফল খৎনা', 'circumcisions') }}</p></div>
            <div><p class="font-head text-[34px] font-bold text-teal">{{ useNum()(String(stats.since)) }}</p><p class="text-[14.5px]">{{ t('প্রতিষ্ঠা', 'founded') }}</p></div>
            <div><p class="font-head text-[34px] font-bold text-teal"><CountUp :to="stats.branches" /></p><p class="text-[14.5px]">{{ t('শাখা', 'branches') }}</p></div>
          </div>
        </div>
      </div>
    </section>

    <section class="section border-t border-line">
      <div class="wrap max-w-3xl text-center">
        <h2 v-split class="h-section">{{ t(future.title) }}</h2>
        <p v-reveal class="lead mt-5">{{ t(future.text) }}</p>
        <div v-reveal class="mt-8 flex flex-wrap justify-center gap-3">
          <NuxtLinkLocale to="/why-sakina" class="btn-teal">{{ t('কেন সাকিনা', 'Why choose Sakina') }}</NuxtLinkLocale>
          <NuxtLinkLocale to="/doctors" class="btn-line">{{ t('আমাদের বিশেষজ্ঞ', 'Our specialists') }}</NuxtLinkLocale>
        </div>
      </div>
    </section>
    <CtaBand />
  </div>
</template>
