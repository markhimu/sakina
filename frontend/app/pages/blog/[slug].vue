<script setup lang="ts">
import { posts, site } from '~/data/site'
const d = useDate()
const n = useNum()
const route = useRoute()
const found = computed(() => posts.find((p) => p.slug === route.params.slug))
if (!found.value) throw createError({ statusCode: 404, statusMessage: 'Article not found', fatal: true })
const post = computed(() => found.value!)
const related = computed(() => posts.filter((p) => p.slug !== post.value.slug).slice(0, 3))
useHead({ title: () => post.value.title })

// reading progress for the article column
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
    <section class="bg-mint pattern-stars-teal">
      <div class="wrap max-w-4xl py-14 text-center lg:py-20">
        <nav class="flex items-center justify-center gap-2 text-[14px] text-slate" aria-label="Breadcrumb">
          <NuxtLink to="/" class="hover:text-teal">Home</NuxtLink>
          <AppIcon name="chevron" :size="14" />
          <NuxtLink to="/blog" class="hover:text-teal">Blog</NuxtLink>
        </nav>
        <h1 v-split="'now'" class="mt-5 text-[36px] sm:text-[50px]">{{ post.title }}</h1>
        <p v-reveal class="mt-4 text-[15px] text-slate">{{ d(post.date) }}, {{ n(post.minutes) }} min read</p>
      </div>
    </section>
    <div class="wrap max-w-5xl">
      <div v-reveal="'clip'" class="-mt-2 aspect-[16/8] overflow-hidden rounded-[36px]">
        <Pic v-parallax="10" :name="post.image" :alt="post.title" sizes="(min-width:1024px) 1000px, 92vw" eager />
      </div>
    </div>
    <section class="py-16 lg:py-20">
      <div class="wrap grid max-w-5xl gap-12 lg:grid-cols-[1fr_220px]">
        <article ref="article" class="max-w-[68ch] space-y-6 text-[19px] leading-[1.95] text-ink/90">
          <p class="font-head text-[24px] font-semibold leading-snug text-ink">{{ post.excerpt }}</p>
          <p v-for="(b, i) in post.body" :key="i" v-reveal>{{ b }}</p>
          <div v-reveal class="rounded-[28px] bg-mint p-7">
            <p class="font-head text-[20px] font-bold text-ink">আরও জানতে চান?</p>
            <p class="mt-1 text-[16.5px]">আমাদের টিম Free Consultation দেয়। কল করুন <a :href="site.phoneHref" class="font-semibold text-teal">{{ n(site.phone) }}</a></p>
          </div>
        </article>
        <aside class="hidden lg:block">
          <div class="sticky top-36">
            <p class="text-[14px] text-slate">Reading progress</p>
            <div class="mt-2 h-1.5 overflow-hidden rounded-full bg-mint"><span class="block h-full origin-left bg-teal" :style="{ transform: `scaleX(${progress})` }" /></div>
            <NuxtLink to="/book" class="btn-teal mt-8 w-full !px-4 text-[15px]">Appointment</NuxtLink>
          </div>
        </aside>
      </div>
    </section>
    <section class="border-t border-line py-20">
      <div class="wrap">
        <h2 class="text-[32px]">Keep Reading</h2>
        <div v-reveal class="mt-10 grid gap-10 md:grid-cols-3">
          <div v-for="p in related" :key="p.slug" data-stagger><PostCard :post="p" /></div>
        </div>
      </div>
    </section>
  </div>
</template>
