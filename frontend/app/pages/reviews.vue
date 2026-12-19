<script setup lang="ts">
import { reels, site, stats } from '~/data/site'

// Patient reviews: the client asked for real parents' experiences instead of samples. Until review text is supplied
// (or a Google/Facebook feed is connected via the CMS), the page shows the clinic's real video testimonials and sends
// visitors to read and write reviews on Google and Facebook. No review text is invented here.
const t = useT()
const n = useNum()
useHead({ title: () => t('অভিভাবকদের মতামত', 'Patient Reviews') })
const googleReviews = 'https://www.google.com/maps/search/?api=1&query=Sakina+Health+Center+Dhaka' // CONFIRM: Google Business Profile review link
const testimonials = reels.filter((r) => r.cat === 'parents' || r.cat === 'child')
</script>

<template>
  <div>
    <PageHero
      :crumbs="[{ label: t('অভিভাবকদের মতামত', 'Patient Reviews') }]"
      :title="t('ভয় নিয়ে এসেছিলেন, ফিরেছেন হাসিমুখে', 'They came in worried and left smiling')"
      :lead="t(`${n(stats.circumcisions)}-এরও বেশি পরিবারের আস্থা। অভিভাবকদের নিজেদের ভিডিও দেখুন, গুগল ও ফেসবুকে তাঁদের রিভিউ পড়ুন।`, `Trusted by more than ${n(stats.circumcisions)} families. Watch parents’ own videos and read their reviews on Google and Facebook.`)"
    />

    <section class="section">
      <div class="wrap">
        <div class="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <h2 v-split class="h-section">{{ t('ভিডিও টেস্টিমোনিয়াল', 'Video testimonials') }}</h2>
          <NuxtLinkLocale to="/gallery" class="link-arrow">{{ t('সব ভিডিও', 'All videos') }} <AppIcon name="arrow" :size="17" /></NuxtLinkLocale>
        </div>
        <div v-reveal class="mt-10 grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-4">
          <div v-for="r in testimonials" :key="r.image" data-stagger>
            <ReelCard :reel="r" show-cat />
            <p class="mt-3 font-head text-[16.5px] font-bold text-ink">{{ t(r.title) }}</p>
          </div>
        </div>
      </div>
    </section>

    <section class="section border-y border-line bg-mint/60">
      <div class="wrap">
        <h2 v-split class="h-section max-w-2xl">{{ t('গুগল ও ফেসবুকে অভিভাবকদের রিভিউ', 'Parents’ reviews on Google and Facebook') }}</h2>
        <div v-reveal class="mt-10 grid gap-5 md:grid-cols-2">
          <div data-stagger class="flex flex-col rounded-3xl border border-line bg-white p-8">
            <div class="flex items-center gap-3">
              <span class="flex h-12 w-12 items-center justify-center rounded-2xl bg-mint font-head text-[22px] font-bold text-teal">G</span>
              <div><h3 class="text-[20px]">Google Reviews</h3><div class="flex gap-0.5 text-sun"><AppIcon v-for="s in 5" :key="s" name="star" :size="16" /></div></div>
            </div>
            <p class="mt-4 flex-1 text-[15.5px]">{{ t('আমাদের গুগল বিজনেস প্রোফাইলে অভিভাবকদের রিভিউ পড়ুন, অথবা আপনার অভিজ্ঞতা লিখুন।', 'Read parents’ reviews on our Google Business Profile, or write your own.') }}</p>
            <a :href="googleReviews" target="_blank" rel="noopener" class="btn-line mt-6 self-start">{{ t('গুগলে রিভিউ দেখুন', 'See Google reviews') }} <AppIcon name="arrow-up-right" :size="17" /></a>
          </div>
          <div data-stagger class="flex flex-col rounded-3xl border border-line bg-white p-8">
            <div class="flex items-center gap-3">
              <span class="flex h-12 w-12 items-center justify-center rounded-2xl bg-mint text-teal"><AppIcon name="facebook" :size="24" /></span>
              <div><h3 class="text-[20px]">Facebook Reviews</h3><div class="flex gap-0.5 text-sun"><AppIcon v-for="s in 5" :key="s" name="star" :size="16" /></div></div>
            </div>
            <p class="mt-4 flex-1 text-[15.5px]">{{ t('ফেসবুক পেজে অভিভাবকদের রিকমেন্ডেশন ও নিয়মিত নতুন রিলস দেখুন।', 'See parents’ recommendations and new reels on our Facebook page.') }}</p>
            <a :href="site.social.facebook" target="_blank" rel="noopener" class="btn-line mt-6 self-start">{{ t('ফেসবুকে দেখুন', 'Open Facebook') }} <AppIcon name="arrow-up-right" :size="17" /></a>
          </div>
        </div>
        <div v-reveal class="mt-8 flex flex-col items-start gap-4 rounded-3xl bg-teal p-7 text-white sm:flex-row sm:items-center sm:justify-between">
          <p class="max-w-2xl text-[16.5px]">{{ t('নিজের চোখে দেখতে চান? যেকোনো শুক্রবার সেন্টারে এসে সরাসরি অভিভাবক ও শিশুদের সাথে কথা বলুন।', 'Want to see for yourself? Visit on any Friday and talk to parents and children in person.') }}</p>
          <NuxtLinkLocale to="/branches" class="btn-white shrink-0">{{ t('শাখা দেখুন', 'Find a branch') }}</NuxtLinkLocale>
        </div>
      </div>
    </section>
    <CtaBand />
  </div>
</template>
