<script setup lang="ts">
import { posts, blogCategories, type BlogCat } from '~/data/posts'

const t = useT()
const n = useNum()
const route = useRoute()
useHead({ title: () => t('ব্লগ ও শিশু যত্ন', 'Blog & Child Care Tips') })

const cat = ref<BlogCat | 'all'>('all')
const q = ref('')
watch(() => route.query.cat, (c) => { if (typeof c === 'string' && blogCategories.some((x) => x.key === c)) cat.value = c as BlogCat }, { immediate: true })

const sorted = [...posts].sort((a, b) => b.date.localeCompare(a.date))
const norm = (s: string) => s.toLowerCase()
const results = computed(() => sorted.filter((p) => {
  if (cat.value !== 'all' && p.cat !== cat.value) return false
  if (!q.value.trim()) return true
  const hay = norm([p.title.bn, p.title.en, p.excerpt.bn, p.excerpt.en].join(' '))
  return norm(q.value).split(/\s+/).every((w) => hay.includes(w))
}))
const filtering = computed(() => cat.value !== 'all' || q.value.trim() !== '')
</script>

<template>
  <div>
    <PageHero
      :crumbs="[{ label: t('ব্লগ ও শিশু যত্ন', 'Blog & Child Care Tips') }]"
      :title="t('জানুন, বুঝুন, নিশ্চিন্ত থাকুন', 'Know more, worry less')"
      :lead="t('খৎনার সঠিক সময়, পদ্ধতি, পরিচর্যা আর শিশুর মানসিক প্রস্তুতি নিয়ে সাকিনার মেডিকেল টিমের পর্যালোচিত লেখা।', 'Articles on timing, methods, aftercare and preparing your child, reviewed by Sakina’s medical team.')"
    />
    <section class="section">
      <div class="wrap">
        <div class="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div class="flex flex-wrap gap-2.5" role="group" :aria-label="t('ক্যাটাগরি', 'Categories')">
            <button type="button" class="chip" :class="cat === 'all' ? 'chip-on' : ''" :aria-pressed="cat === 'all'" @click="cat = 'all'">{{ t('সব লেখা', 'All') }}</button>
            <button v-for="c in blogCategories" :key="c.key" type="button" class="chip" :class="cat === c.key ? 'chip-on' : ''" :aria-pressed="cat === c.key" @click="cat = c.key">{{ t(c.label) }}</button>
          </div>
          <label class="relative block w-full lg:w-80">
            <span class="sr-only">{{ t('লেখা খুঁজুন', 'Search articles') }}</span>
            <AppIcon name="search" :size="19" class="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate" />
            <input v-model="q" type="search" class="field !pl-11" :placeholder="t('লেখা খুঁজুন…', 'Search articles…')">
          </label>
        </div>

        <p class="mt-6 text-[14.5px] text-slate" aria-live="polite">{{ n(results.length) }} {{ t('টি লেখা', results.length === 1 ? 'article' : 'articles') }}</p>

        <template v-if="results.length">
          <div v-if="!filtering" class="mt-8 grid items-center gap-10 lg:grid-cols-[1.3fr_1fr]">
            <PostCard :post="results[0]!" large />
            <div class="space-y-8"><div v-for="p in results.slice(1, 3)" :key="p.slug"><PostCard :post="p" /></div></div>
          </div>
          <div class="mt-12 grid gap-10 md:grid-cols-2 lg:grid-cols-3" :class="!filtering ? 'border-t border-line pt-12' : ''">
            <div v-for="p in filtering ? results : results.slice(3)" :key="p.slug"><PostCard :post="p" /></div>
          </div>
        </template>
        <div v-else class="mt-10 rounded-3xl border border-dashed border-line p-12 text-center">
          <p class="text-[17px]">{{ t('কোনো লেখা পাওয়া যায়নি। অন্য শব্দ দিয়ে খুঁজুন বা সব লেখা দেখুন।', 'No articles found. Try another word or see all articles.') }}</p>
          <button type="button" class="btn-line mt-5" @click="cat = 'all'; q = ''">{{ t('সব লেখা দেখুন', 'Show all articles') }}</button>
        </div>
      </div>
    </section>
    <CtaBand />
  </div>
</template>
