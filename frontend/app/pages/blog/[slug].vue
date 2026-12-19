<script setup lang="ts">
import { posts, authors, blogCategories } from '~/data/posts'
import { site } from '~/data/site'

const t = useT()
const d = useDate()
const n = useNum()
const route = useRoute()
const found = computed(() => posts.find((p) => p.slug === route.params.slug))
if (!found.value) throw createError({ statusCode: 404, statusMessage: 'Article not found', fatal: true })
const post = computed(() => found.value!)
const author = computed(() => authors[post.value.author])
const cat = computed(() => blogCategories.find((c) => c.key === post.value.cat))
const related = computed(() => [...posts.filter((p) => p.slug !== post.value.slug && p.cat === post.value.cat), ...posts.filter((p) => p.slug !== post.value.slug && p.cat !== post.value.cat)].slice(0, 3))
useHead({ title: () => t(post.value.title) })
useHead(() => ({
  meta: [{ name: 'description', content: t(post.value.excerpt) }],
  script: [{ type: 'application/ld+json', innerHTML: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: t(post.value.title), datePublished: post.value.date, author: { '@type': post.value.author === 'shuaib' ? 'Person' : 'Organization', name: t(author.value.name) }, publisher: { '@type': 'Organization', name: 'Sakina Health Center' }, image: `https://sakinahealthcenter.com/images/${post.value.image}.webp` }) }],
}))

const article = ref<HTMLElement>()
const progress = ref(0)
const onScroll = () => {
  const el = article.value
  if (!el) return
  const r = el.getBoundingClientRect()
  progress.value = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - window.innerHeight * 0.6)))
}
onMounted(() => window.addEventListener('scroll', onScroll, { passive: true }))
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))
</script>

<template>
  <div>
    <section class="border-b border-line">
      <div class="wrap max-w-4xl py-12 text-center lg:py-16">
        <nav class="flex flex-wrap items-center justify-center gap-2 text-[14px] text-slate" :aria-label="t('ব্রেডক্রাম্ব', 'Breadcrumb')">
          <NuxtLinkLocale to="/" class="hover:text-teal">{{ t('হোম', 'Home') }}</NuxtLinkLocale>
          <AppIcon name="chevron" :size="13" />
          <NuxtLinkLocale to="/blog" class="hover:text-teal">{{ t('ব্লগ', 'Blog') }}</NuxtLinkLocale>
          <template v-if="cat"><AppIcon name="chevron" :size="13" /><NuxtLinkLocale :to="{ path: '/blog', query: { cat: cat.key } }" class="hover:text-teal">{{ t(cat.label) }}</NuxtLinkLocale></template>
        </nav>
        <h1 v-split="'now'" class="mt-5 text-[32px] sm:text-[44px]">{{ t(post.title) }}</h1>
        <p v-reveal class="mt-4 text-[15px] text-slate">{{ t(author.name) }} · {{ d(post.date) }} · {{ n(post.minutes) }} {{ t('মিনিট পড়া', 'min read') }}</p>
      </div>
    </section>
    <div class="wrap max-w-5xl pt-10">
      <div v-reveal="'clip'" class="aspect-[16/8] overflow-hidden rounded-[32px]"><Pic v-parallax="8" :name="post.image" :alt="t(post.title)" sizes="(min-width:1024px) 1000px, 92vw" eager /></div>
    </div>

    <section class="py-14 lg:py-16">
      <div class="wrap grid max-w-5xl gap-12 lg:grid-cols-[1fr_230px]">
        <article ref="article" class="max-w-[70ch] text-[18px] leading-[1.95] text-ink/90">
          <p class="mb-8 font-head text-[22px] font-bold leading-snug text-ink">{{ t(post.excerpt) }}</p>
          <template v-for="(b, i) in post.body" :key="i">
            <h2 v-if="'h' in b" class="mb-4 mt-10 text-[26px]">{{ t(b.h) }}</h2>
            <p v-else-if="'p' in b" class="mb-5">{{ t(b.p) }}</p>
            <ul v-else-if="'ul' in b" class="mb-6 space-y-2.5">
              <li v-for="(li, k) in b.ul" :key="k" class="flex gap-3"><AppIcon name="check" :size="19" class="mt-1.5 shrink-0 text-teal" />{{ t(li) }}</li>
            </ul>
            <NuxtLinkLocale v-else-if="'link' in b" :to="b.link.to" class="mb-5 flex items-center justify-between gap-4 rounded-2xl border border-line px-5 py-4 font-bold text-teal transition hover:border-teal hover:bg-mint">
              {{ t(b.link.label) }} <AppIcon name="arrow" :size="18" class="shrink-0" />
            </NuxtLinkLocale>
          </template>

          <!-- medical review + author -->
          <div class="mt-12 space-y-4 border-t border-line pt-8 text-[15.5px]">
            <div v-if="post.medicalReview" class="flex items-start gap-3 rounded-2xl bg-mint px-5 py-4">
              <AppIcon name="shield" :size="21" class="mt-0.5 shrink-0 text-teal" />
              <p><strong class="text-ink">{{ t('চিকিৎসা-সংক্রান্ত পর্যালোচনা', 'Medical review') }}:</strong> {{ t(post.medicalReview) }}. {{ t('এই লেখা সাধারণ তথ্যের জন্য; আপনার সন্তানের জন্য নির্দিষ্ট পরামর্শ নিতে চিকিৎসকের সাথে কথা বলুন।', 'This article is general information; for advice about your child, speak to a doctor.') }}</p>
            </div>
            <div class="flex items-center gap-4 rounded-2xl border border-line px-5 py-4">
              <span class="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-teal text-white"><AppIcon name="user" :size="22" /></span>
              <div><p class="text-[13.5px] text-slate">{{ t('লেখক', 'Written by') }}</p><p class="font-bold text-ink">{{ t(author.name) }}</p><p class="text-[14px] text-slate">{{ t(author.role) }}</p></div>
            </div>
          </div>
        </article>
        <aside class="hidden lg:block">
          <div class="sticky top-36 space-y-6">
            <div>
              <p class="text-[14px] text-slate">{{ t('পড়া হয়েছে', 'Reading progress') }}</p>
              <div class="mt-2 h-1.5 overflow-hidden rounded-full bg-mint"><span class="block h-full origin-left bg-teal" :style="{ transform: `scaleX(${progress})` }" /></div>
            </div>
            <div class="rounded-2xl bg-teal p-5 text-white">
              <p class="font-bold">{{ t('প্রশ্ন আছে?', 'Questions?') }}</p>
              <a :href="site.hotlineHref" class="mt-1 block text-[18px] font-bold">{{ n(site.hotlineDisplay) }}</a>
              <NuxtLinkLocale to="/book" class="btn-white mt-4 w-full !px-3 !py-3 text-[14px]">{{ t('অ্যাপয়েন্টমেন্ট', 'Book now') }}</NuxtLinkLocale>
            </div>
          </div>
        </aside>
      </div>
    </section>

    <section class="border-t border-line py-16">
      <div class="wrap">
        <h2 class="text-[28px]">{{ t('সংশ্লিষ্ট লেখা', 'Related articles') }}</h2>
        <div v-reveal class="mt-10 grid gap-10 md:grid-cols-3">
          <div v-for="p in related" :key="p.slug" data-stagger><PostCard :post="p" /></div>
        </div>
      </div>
    </section>
  </div>
</template>
