<script setup lang="ts">
import { branches, site } from '~/data/site'
const n = useNum()
useHead({ title: () => 'Our Branches' })
const mapSrc = (q: string) => `https://www.google.com/maps?q=${encodeURIComponent(q)}&output=embed`
const dirSrc = (q: string) => `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(q)}`
// Maps load only after a tap, so the page stays fast and no Google request is made until asked.
const shown = ref<Record<string, boolean>>({})
</script>

<template>
  <div>
    <PageHero
      crumb="Branches"
      title="ঢাকার তিন প্রান্তে তিনটি শাখা"
      lead="মিরপুর, শনির আখড়া ও বনশ্রী। যে শাখা আপনার কাছে, সেখানেই একই মানের সেবা।"
      image="eid-kids"
      position="center 30%"
    />
    <section class="py-24 lg:py-32">
      <div class="wrap space-y-24">
        <article v-for="(b, i) in branches" :id="b.slug" :key="b.slug" class="grid scroll-mt-36 items-stretch gap-10 lg:grid-cols-2">
          <div class="flex flex-col justify-center" :class="i % 2 ? 'lg:order-2' : ''">
            <div class="flex items-center gap-3">
              <h2 v-split class="h-section">{{ b.name }}</h2>
              <span v-if="b.isNew" class="rounded-full bg-lime/40 px-3 py-1 text-[14px] font-semibold text-teal-deep">New Branch</span>
            </div>
            <ul v-reveal class="mt-8 space-y-5 text-[17px]">
              <li data-stagger class="flex gap-4"><span class="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-mint text-teal"><AppIcon name="map" :size="20" /></span><span class="pt-2">{{ b.address }}</span></li>
              <li data-stagger class="flex gap-4"><span class="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-mint text-teal"><AppIcon name="phone" :size="20" /></span><a :href="site.phoneHref" class="pt-2 font-semibold text-ink hover:text-teal">{{ n(site.phone) }}</a></li>
              <li data-stagger class="flex gap-4"><span class="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-mint text-teal"><AppIcon name="clock" :size="20" /></span><span class="pt-2">সময়সূচি জানতে কল করুন</span></li>
            </ul>
            <div v-reveal class="mt-8 flex flex-wrap gap-3">
              <NuxtLink :to="`/book?branch=${b.slug}`" class="btn-teal"><AppIcon name="calendar" :size="18" /> Book at This Branch</NuxtLink>
              <a :href="dirSrc(b.map)" target="_blank" rel="noopener" class="btn-line">Get Directions <AppIcon name="arrow-up-right" :size="18" /></a>
            </div>
          </div>
          <div v-reveal="'clip'" class="relative min-h-[380px] overflow-hidden rounded-[36px] bg-mint">
            <iframe v-if="shown[b.slug]" :src="mapSrc(b.map)" class="absolute inset-0 h-full w-full border-0" loading="lazy" referrerpolicy="no-referrer-when-downgrade" :title="b.name" />
            <template v-else>
              <Pic :name="b.image" :alt="b.name" sizes="(min-width:1024px) 620px, 90vw" />
              <span class="absolute inset-0 bg-teal-night/35" />
              <button type="button" class="btn-white absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 shadow-xl" @click="shown[b.slug] = true">
                <AppIcon name="map" :size="19" /> Show on Map
              </button>
            </template>
          </div>
        </article>
      </div>
    </section>
    <CtaBand />
  </div>
</template>
