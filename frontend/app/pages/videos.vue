<script setup lang="ts">
import { reels, site } from '~/data/site'
useHead({ title: () => 'Video Gallery' })
</script>

<template>
  <div>
    <PageHero
      crumb="Videos"
      title="Video Gallery"
      lead="খৎনার দিন, অভিভাবকদের অভিজ্ঞতা আর শিশু যত্নের পরামর্শ। নিয়মিত নতুন ভিডিও আসে আমাদের ফেসবুক ও ইউটিউবে।"
    >
      <div class="flex flex-wrap gap-3">
        <a :href="site.social.youtube" target="_blank" rel="noopener" class="btn-teal"><AppIcon name="youtube" :size="19" /> YouTube Channel</a>
        <a :href="site.social.facebook" target="_blank" rel="noopener" class="btn-line"><AppIcon name="facebook" :size="18" /> Facebook</a>
      </div>
    </PageHero>
    <section class="py-24 lg:py-32">
      <div class="wrap">
        <div v-reveal class="grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-3 lg:grid-cols-4">
          <div v-for="(r, i) in reels" :key="r.image" data-stagger :class="i % 2 ? 'lg:translate-y-14' : ''">
            <ReelCard :reel="r" />
            <p class="mt-4 font-head text-[18px] font-semibold text-ink">{{ r.title }}</p>
          </div>
        </div>
      </div>
    </section>
    <CtaBand />
  </div>
</template>
