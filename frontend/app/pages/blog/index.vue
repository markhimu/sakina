<script setup lang="ts">
import { posts } from '~/data/site'
useHead({ title: () => 'Blog & Child Care Tips' })
const sorted = computed(() => [...posts].sort((a, b) => b.date.localeCompare(a.date)))
</script>

<template>
  <div>
    <PageHero
      crumb="Blog"
      title="জানুন, বুঝুন, নিশ্চিন্ত থাকুন"
      lead="সঠিক সময়, সঠিক Method, সঠিক যত্ন। খৎনা আর শিশু যত্ন নিয়ে সহজ ভাষায় লেখা।"
    />
    <section class="py-24 lg:py-28">
      <div class="wrap">
        <div v-reveal class="grid items-center gap-10 lg:grid-cols-[1.3fr_1fr]">
          <PostCard :post="sorted[0]!" large />
          <div class="space-y-8">
            <div v-for="p in sorted.slice(1, 3)" :key="p.slug" data-stagger><PostCard :post="p" /></div>
          </div>
        </div>
        <div v-reveal class="mt-20 grid gap-10 border-t border-line pt-16 md:grid-cols-3">
          <div v-for="p in sorted.slice(3)" :key="p.slug" data-stagger><PostCard :post="p" /></div>
        </div>
      </div>
    </section>
    <CtaBand />
  </div>
</template>
