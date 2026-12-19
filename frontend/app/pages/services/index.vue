<script setup lang="ts">
import { methods, methodsIntro, whichMethod, recovery } from '~/data/methods'

const t = useT()
useHead({ title: () => t('আমাদের সেবা', 'Our Services') })
</script>

<template>
  <div>
    <PageHero
      :crumbs="[{ label: t('আমাদের সেবা', 'Our Services') }]"
      :title="t(methodsIntro.title)"
      :lead="t(methodsIntro.lead)"
      image="banasree-08"
    >
      <div class="flex flex-wrap gap-3">
        <NuxtLinkLocale to="/book" class="btn-teal"><AppIcon name="calendar" :size="18" /> {{ t('অ্যাপয়েন্টমেন্ট নিন', 'Book Appointment') }}</NuxtLinkLocale>
        <NuxtLinkLocale to="/free-consultation" class="btn-line">{{ t('কোন পদ্ধতি উপযুক্ত, জেনে নিন', 'Ask which method fits') }}</NuxtLinkLocale>
      </div>
    </PageHero>

    <section class="section">
      <div class="wrap">
        <p v-reveal class="mx-auto max-w-3xl text-center font-head text-[21px] font-bold leading-relaxed text-ink sm:text-[24px]">{{ t(methodsIntro.belief) }}</p>
        <div class="mt-16 space-y-24">
          <article v-for="(m, i) in methods" :key="m.slug" class="grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
            <div class="relative" :class="i % 2 ? 'lg:order-2' : ''">
              <div v-reveal="'clip'" class="arch mx-auto aspect-[4/5] max-w-[420px]">
                <Pic v-parallax="10" :name="m.image" :alt="t(m.name)" sizes="(min-width:1024px) 420px, 90vw" />
              </div>
              <div class="bob absolute bottom-8 rounded-2xl bg-white px-5 py-4 shadow-[0_24px_50px_-20px_rgba(1,61,47,.45)]" :class="i % 2 ? 'right-0 sm:right-6' : 'left-0 sm:left-6'">
                <p class="text-[13px] text-slate">{{ t('মূল প্রক্রিয়া', 'Procedure') }}</p>
                <p class="font-head text-[21px] font-bold text-teal">{{ t(m.time) }}</p>
              </div>
            </div>
            <div>
              <span v-if="m.mostUsed" class="mb-4 inline-block rounded-full bg-green/15 px-3.5 py-1 text-[13.5px] font-bold text-teal-deep">{{ t('সর্বাধিক ব্যবহৃত', 'Most used') }}</span>
              <h2 v-split class="h-section">{{ t(m.name) }}</h2>
              <p v-reveal class="mt-2 font-bold text-teal">{{ t(m.tagline) }}</p>
              <p v-reveal class="lead mt-4">{{ t(m.summary) }}</p>
              <dl v-reveal class="mt-7 grid gap-3 sm:grid-cols-2">
                <div data-stagger class="rounded-2xl border border-line p-4"><dt class="text-[13.5px] text-slate">{{ t('উপযোগী', 'Best for') }}</dt><dd class="mt-1 font-bold text-ink">{{ t(m.bestFor) }}</dd></div>
                <div data-stagger class="rounded-2xl border border-line p-4"><dt class="text-[13.5px] text-slate">{{ t('সেরে ওঠা', 'Recovery') }}</dt><dd class="mt-1 font-bold text-ink">{{ t(m.recovery) }}</dd></div>
              </dl>
              <div class="mt-7 flex flex-wrap gap-3">
                <NuxtLinkLocale :to="`/services/${m.slug}`" class="btn-teal">{{ t('বিস্তারিত দেখুন', 'Learn more') }} <AppIcon name="arrow" :size="18" /></NuxtLinkLocale>
                <NuxtLinkLocale :to="{ path: '/book', query: { method: m.slug } }" class="btn-line">{{ t('এই পদ্ধতিতে বুক করুন', 'Book this method') }}</NuxtLinkLocale>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>

    <section class="section border-y border-line bg-mint/60">
      <div class="wrap max-w-4xl text-center">
        <h2 v-split class="h-section">{{ t(whichMethod.title) }}</h2>
        <p v-for="(p, i) in whichMethod.body" :key="i" v-reveal class="lead mt-5">{{ t(p) }}</p>
      </div>
    </section>

    <!-- recovery -->
    <section id="aftercare" class="section scroll-mt-32">
      <div class="wrap">
        <div class="max-w-3xl">
          <h2 v-split class="h-section">{{ t(recovery.title) }}</h2>
          <p v-reveal class="lead mt-4">{{ t(recovery.lead) }}</p>
        </div>
        <div v-reveal class="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div v-for="(s, i) in recovery.signs" :key="i" data-stagger class="rounded-3xl border border-line p-6">
            <span class="flex h-12 w-12 items-center justify-center rounded-2xl bg-mint text-teal"><AppIcon :name="s.icon" :size="22" /></span>
            <h3 class="mt-4 text-[19px]">{{ t(s.title) }}</h3>
            <p class="mt-2 text-[15px]">{{ t(s.text) }}</p>
          </div>
          <div data-stagger class="rounded-3xl bg-teal p-6 text-white">
            <h3 class="text-[19px] text-white">{{ t('নিয়মিত পরিচর্যা', 'Daily care') }}</h3>
            <ul class="mt-3 space-y-2 text-[15px]">
              <li v-for="(c, k) in recovery.careList" :key="k" class="flex gap-2"><AppIcon name="check" :size="17" class="mt-1 shrink-0 text-lime" />{{ t(c) }}</li>
            </ul>
          </div>
        </div>
        <div v-reveal class="mt-8 flex items-start gap-4 rounded-3xl border border-red-200 bg-red-50/60 p-6">
          <AppIcon name="info" :size="24" class="mt-0.5 shrink-0 text-red-600" />
          <p class="text-[15.5px] text-ink">{{ t(recovery.redFlags) }}</p>
        </div>
      </div>
    </section>
    <CtaBand />
  </div>
</template>
