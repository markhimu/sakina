<script setup lang="ts">
import { site, branches } from '~/data/site'

const t = useT()
const n = useNum()
useHead({ title: () => t('যোগাযোগ', 'Contact Us') })

const channels = computed(() => [
  { icon: 'phone', label: t('আইপি হটলাইন', 'IP Hotline'), value: n(site.hotlineDisplay), href: site.hotlineHref, main: true },
  { icon: 'phone', label: t('মোবাইল', 'Mobile'), value: n(site.mobileDisplay), href: site.mobileHref },
  { icon: 'whatsapp', label: 'WhatsApp', value: n(site.whatsappDisplay), href: site.whatsapp },
  { icon: 'mail', label: t('ইমেইল', 'Email'), value: site.email, href: `mailto:${site.email}` },
])
</script>

<template>
  <div>
    <PageHero
      :crumbs="[{ label: t('যোগাযোগ', 'Contact Us') }]"
      :title="t('আমাদের সাথে কথা বলুন', 'Talk to us')"
      :lead="t('কল, হোয়াটসঅ্যাপ, ইমেইল, অথবা সরাসরি যেকোনো শাখায় চলে আসুন। প্রতিদিন সকাল ১১টা থেকে সন্ধ্যা ৭টা পর্যন্ত।', 'Call, WhatsApp, email or visit any branch, daily from 11 am to 7 pm.')"
    />
    <section class="py-16">
      <div class="wrap">
        <div v-reveal class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <a v-for="c in channels" :key="c.label" v-tilt="5" data-stagger :href="c.href" :target="c.href.startsWith('http') ? '_blank' : undefined" rel="noopener" class="group rounded-3xl border p-7 transition" :class="c.main ? 'border-teal bg-teal text-white' : 'border-line bg-white hover:border-teal'">
            <span class="flex h-12 w-12 items-center justify-center rounded-2xl transition" :class="c.main ? 'bg-white text-teal' : 'bg-mint text-teal group-hover:bg-teal group-hover:text-white'"><AppIcon :name="c.icon" :size="24" /></span>
            <p class="mt-5 text-[14px]" :class="c.main ? 'text-white/80' : 'text-slate'">{{ c.label }}</p>
            <p class="mt-1 break-all font-head text-[19px] font-bold" :class="c.main ? 'text-white' : 'text-ink'">{{ c.value }}</p>
          </a>
        </div>
      </div>
    </section>
    <section class="pb-20 lg:pb-28">
      <div class="wrap grid gap-12 lg:grid-cols-2">
        <div>
          <h2 v-split class="h-section">{{ t('মেসেজ পাঠান', 'Send a message') }}</h2>
          <div v-reveal class="mt-8"><ConsultForm kind="contact" /></div>
        </div>
        <div>
          <h2 v-split class="h-section">{{ t('শাখার ঠিকানা', 'Branch addresses') }}</h2>
          <ul v-reveal class="mt-8 space-y-4">
            <li v-for="b in branches" :key="b.slug" data-stagger class="rounded-3xl border border-line p-6">
              <h3 class="text-[20px]">{{ t(b.name) }}</h3>
              <p class="mt-2 flex gap-2.5 text-[15.5px]"><AppIcon name="map" :size="18" class="mt-1 shrink-0 text-teal" />{{ t(b.address) }}</p>
              <p class="mt-1 flex gap-2.5 text-[15.5px]"><AppIcon name="clock" :size="18" class="mt-1 shrink-0 text-teal" />{{ t(site.hours) }}</p>
              <div class="mt-4 flex flex-wrap gap-3">
                <NuxtLinkLocale :to="`/branches/${b.slug}`" class="link-arrow text-[15px]">{{ t('বিস্তারিত', 'Details') }} <AppIcon name="arrow" :size="16" /></NuxtLinkLocale>
                <a :href="b.mapUrl" target="_blank" rel="noopener" class="link-arrow text-[15px]"><AppIcon name="directions" :size="16" /> {{ t('গুগল ম্যাপ', 'Google Maps') }}</a>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </section>
  </div>
</template>
