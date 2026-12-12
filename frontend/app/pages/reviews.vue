<script setup lang="ts">
import { reviews, reels, site } from '~/data/site'
useHead({ title: () => 'Parents’ Voices' })
</script>

<template>
  <div>
    <PageHero
      crumb="Parents’ Voices"
      title="ভয় নিয়ে এসেছিলেন, ফিরেছেন হাসিমুখে"
      lead="7,000-এর বেশি পরিবারের অভিজ্ঞতা। ভিডিওতে শুনুন, লেখায় পড়ুন।"
      image="father-baby-glasses"
    />
    <section class="py-24 lg:py-32">
      <div class="wrap">
        <h2 v-split class="h-section">Video Stories</h2>
        <div v-reveal class="mt-12 grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-6">
          <div v-for="r in reels" :key="r.image" data-stagger><ReelCard :reel="r" /></div>
        </div>
      </div>
    </section>
    <section class="bg-mint py-24 lg:py-32">
      <div class="wrap">
        <h2 v-split class="h-section">Parent Reviews</h2>
        <div v-reveal class="mt-12 grid gap-6 md:grid-cols-2">
          <div v-for="(r, i) in reviews" :key="i" data-stagger><ReviewCard :review="r" /></div>
        </div>
        <div class="mt-12 flex flex-col items-center gap-4 text-center">
          <p class="text-[17px]">আপনার অভিজ্ঞতা জানাতে চান?</p>
          <a :href="site.social.facebook" target="_blank" rel="noopener" class="btn-teal"><AppIcon name="facebook" :size="18" /> Facebook-এ Review দিন</a>
        </div>
      </div>
    </section>
    <CtaBand />
  </div>
</template>
