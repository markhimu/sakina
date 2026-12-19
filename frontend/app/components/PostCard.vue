<script setup lang="ts">
import { blogCategories, type Post } from '~/data/posts'

const props = defineProps<{ post: Post; large?: boolean }>()
const t = useT()
const d = useDate()
const n = useNum()
const cat = computed(() => blogCategories.find((c) => c.key === props.post.cat))
</script>

<template>
  <NuxtLinkLocale :to="`/blog/${post.slug}`" class="group flex h-full flex-col">
    <div class="relative overflow-hidden rounded-3xl" :class="large ? 'aspect-[16/11]' : 'aspect-[4/3]'">
      <Pic :name="post.image" :alt="t(post.title)" sizes="(min-width:1024px) 600px, 90vw" class="transition duration-[1.2s] ease-(--ease-out-soft) group-hover:scale-110" />
      <span v-if="cat" class="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-[13px] font-bold text-teal">{{ t(cat.label) }}</span>
    </div>
    <p class="mt-5 text-[14px] text-slate">{{ d(post.date) }} · {{ n(post.minutes) }} {{ t('মিনিট পড়া', 'min read') }}</p>
    <h3 class="mt-1.5 transition group-hover:text-teal" :class="large ? 'text-[26px] sm:text-[30px]' : 'text-[20px]'">{{ t(post.title) }}</h3>
    <p class="mt-2 line-clamp-2 text-[15.5px]">{{ t(post.excerpt) }}</p>
    <span class="link-arrow mt-4 text-[15px]">{{ t('পড়ুন', 'Read more') }} <AppIcon name="arrow" :size="16" /></span>
  </NuxtLinkLocale>
</template>
