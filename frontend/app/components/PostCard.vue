<script setup lang="ts">
import type { Post } from '~/data/site'

defineProps<{ post: Post; large?: boolean }>()
const d = useDate()
const n = useNum()
</script>

<template>
  <NuxtLink :to="`/blog/${post.slug}`" class="group flex h-full flex-col">
    <div class="relative overflow-hidden rounded-[26px]" :class="large ? 'aspect-[16/11]' : 'aspect-[4/3]'">
      <Pic :name="post.image" :alt="post.title" sizes="(min-width:1024px) 600px, 90vw" class="transition duration-[1.2s] ease-(--ease-out-soft) group-hover:scale-110" />
    </div>
    <p class="mt-5 text-[14px] text-slate">{{ d(post.date) }}, {{ n(post.minutes) }} min read</p>
    <h3 class="mt-1.5 transition group-hover:text-teal" :class="large ? 'text-[28px] sm:text-[32px]' : 'text-[22px]'">{{ post.title }}</h3>
    <p class="mt-2 line-clamp-2 text-[16px]">{{ post.excerpt }}</p>
    <span class="link-arrow mt-4 text-[15px]">Read More <AppIcon name="arrow" :size="16" /></span>
  </NuxtLink>
</template>
