<script setup lang="ts">
import { gsap } from 'gsap'
import { site } from '~/data/site'

const route = useRoute()
const t = useT()
const lang = useLang()

// <html lang>, hreflang alternates and og:locale for the current language (from @nuxtjs/i18n).
const i18nHead = useLocaleHead({ seo: true })
useHead(() => ({
  htmlAttrs: { lang: i18nHead.value.htmlAttrs?.lang },
  link: [...(i18nHead.value.link || []), { rel: 'canonical', href: `https://sakinahealthcenter.com${route.path === '/' ? '' : route.path}` }],
  meta: [
    ...(i18nHead.value.meta || []),
    { name: 'description', content: t('সাকিনা হেলথ সেন্টার: বাংলাদেশের প্রথম শুধুমাত্র খৎনা নিয়ে কাজ করা বিশেষায়িত প্রতিষ্ঠান। অ্যালিসক্ল্যাম্প, জেডএসআর ও স্ট্যাপলার পদ্ধতিতে ১০,০০০-এরও বেশি সফল খৎনা। মিরপুর, শনির আখড়া ও বনশ্রী শাখা।', 'Sakina Health Center, Bangladesh’s first circumcision-only clinic. More than 10,000 circumcisions with AlisKlamp, ZSR and stapler methods. Branches in Mirpur, Shonir Akhra and Banasree, Dhaka.') },
  ],
  titleTemplate: (s?: string) => (s ? `${s} | ${t(site.name)}` : t(site.name)),
}))

const pageKey = computed(() => route.path)

// Page change: a teal panel with a curved edge sweeps up over the old page and away from the new one.
const wipe = ref<HTMLElement>()
const reduce = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
const onLeave = (_el: Element, done: () => void) => {
  if (reduce() || !wipe.value) return done()
  gsap.timeline({ onComplete: done })
    .set(wipe.value, { yPercent: 100, display: 'block' })
    .to(wipe.value, { yPercent: 0, duration: 0.6, ease: 'expo.in' })
}
const onEnter = (_el: Element, done: () => void) => {
  if (reduce() || !wipe.value) return done()
  if (!route.hash) window.scrollTo(0, 0)
  gsap.timeline({ onComplete: done })
    .to(wipe.value, { yPercent: -100, duration: 0.8, ease: 'expo.out', delay: 0.05 })
    .set(wipe.value, { display: 'none' })
}
const transition = { name: 'wipe', mode: 'out-in' as const, css: false, onLeave, onEnter }
</script>

<template>
  <div>
    <NuxtRouteAnnouncer />
    <SitePreloader />
    <SiteHeader />
    <main class="pt-[124px]">
      <!-- Keyed by language: switching বাংলা/English remounts the page, so split-text headings are rebuilt in the new language -->
      <div :key="lang">
        <NuxtPage :page-key="pageKey" :transition="transition" />
      </div>
    </main>
    <SiteFooter />
    <FloatingActions />
    <div ref="wipe" class="pointer-events-none fixed inset-0 z-[90] hidden" aria-hidden="true">
      <div class="absolute inset-x-0 -top-[12vh] h-[12vh] rounded-t-[50%] bg-teal" />
      <div class="absolute inset-0 flex items-center justify-center bg-teal pattern-stars">
        <img src="/images/logo-stack-white.png" alt="" width="335" height="260" class="h-20 w-auto opacity-95">
      </div>
      <div class="absolute inset-x-0 -bottom-[12vh] h-[12vh] rounded-b-[50%] bg-teal" />
    </div>
  </div>
</template>
