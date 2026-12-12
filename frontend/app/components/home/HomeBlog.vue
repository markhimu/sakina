<script setup lang="ts">
import { posts } from '~/data/site'
const latest = computed(() => [...posts].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3))
</script>

<template>
  <section class="border-t border-line py-24 lg:py-32">
    <div class="wrap">
      <div class="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <h2 v-split class="h-section max-w-xl">জানুন, বুঝুন, নিশ্চিন্ত থাকুন</h2>
        <NuxtLink to="/blog" class="link-arrow">All Articles <AppIcon name="arrow" :size="17" /></NuxtLink>
      </div>
      <div v-reveal class="mt-12 grid gap-10 md:grid-cols-3">
        <div v-for="p in latest" :key="p.slug" data-stagger><PostCard :post="p" /></div>
      </div>
    </div>
  </section>
</template>
