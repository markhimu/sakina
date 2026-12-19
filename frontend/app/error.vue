<script setup lang="ts">
import type { NuxtError } from '#app'
import { site } from '~/data/site'

const props = defineProps<{ error: NuxtError }>()
const t = useT()
const n = useNum()
const localePath = useLocalePath()
const is404 = computed(() => props.error?.statusCode === 404)
useHead({ title: () => (is404.value ? t('পাতাটি পাওয়া যায়নি', 'Page not found') : t('কিছু একটা ভুল হয়েছে', 'Something went wrong')) })
const links = computed(() => [
  { to: '/services', label: t('আমাদের সেবা', 'Our services') },
  { to: '/branches', label: t('আমাদের শাখা', 'Our branches') },
  { to: '/faq', label: t('সাধারণ প্রশ্ন', 'FAQ') },
  { to: '/contact', label: t('যোগাযোগ', 'Contact') },
])
</script>

<template>
  <div>
    <SiteHeader />
    <main class="relative flex min-h-svh items-center overflow-hidden pt-[124px]">
      <div class="absolute inset-0 pattern-stars-teal" />
      <Ribbon variant="hero" class="pointer-events-none absolute inset-0 h-full w-full" />
      <div class="wrap relative grid items-center gap-12 py-16 lg:grid-cols-2">
        <div>
          <p class="font-head text-[110px] font-bold leading-none text-teal/15 sm:text-[150px]">{{ n(error?.statusCode ?? 404) }}</p>
          <h1 class="-mt-4 text-[34px] sm:text-[46px]">{{ is404 ? t('এই পাতাটি খুঁজে পাওয়া যায়নি', 'We could not find this page') : t('কিছু একটা ভুল হয়েছে', 'Something went wrong') }}</h1>
          <p class="lead mt-4 max-w-md">{{ t('লিংকটি পুরনো হতে পারে বা ঠিকানায় ভুল থাকতে পারে। হোম পেজ থেকে আবার শুরু করুন, অথবা আমাদের আইপি হটলাইনে কল করুন।', 'The link may be old or mistyped. Start again from the home page, or call our IP hotline.') }}</p>
          <div class="mt-8 flex flex-wrap gap-3">
            <button type="button" class="btn-teal" @click="clearError({ redirect: localePath('/') })">{{ t('হোম পেজে যান', 'Go to the home page') }}</button>
            <a :href="site.hotlineHref" class="btn-line"><AppIcon name="phone" :size="18" /> {{ n(site.hotlineDisplay) }}</a>
          </div>
          <ul class="mt-8 flex flex-wrap gap-x-6 gap-y-2">
            <li v-for="l in links" :key="l.to"><button type="button" class="link-arrow text-[15px]" @click="clearError({ redirect: localePath(l.to) })">{{ l.label }} <AppIcon name="arrow" :size="15" /></button></li>
          </ul>
        </div>
        <div class="relative mx-auto w-full max-w-[360px]">
          <div class="arch aspect-[4/5] shadow-2xl"><Pic name="mirpur-05" :alt="t('মিরপুর শাখার খেলার জায়গা', 'Play area at the Mirpur branch')" sizes="360px" eager /></div>
          <div class="spin-slow absolute -left-8 -top-6 h-28 w-28 rounded-full border-2 border-dashed border-green/50" />
        </div>
      </div>
    </main>
    <SiteFooter />
  </div>
</template>
