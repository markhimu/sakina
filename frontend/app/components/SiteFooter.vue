<script setup lang="ts">
import { site, branches } from '~/data/site'
import { methods } from '~/data/methods'

const t = useT()
const n = useNum()
const year = new Date().getFullYear()

const quick = [
  { to: '/about', label: { bn: 'আমাদের সম্পর্কে', en: 'About Us' } },
  { to: '/why-sakina', label: { bn: 'কেন সাকিনা', en: 'Why Choose Sakina' } },
  { to: '/doctors', label: { bn: 'ডাক্তার ও বিশেষজ্ঞ', en: 'Doctors & Experts' } },
  { to: '/reviews', label: { bn: 'অভিভাবকদের মতামত', en: 'Patient Reviews' } },
  { to: '/gallery', label: { bn: 'গ্যালারি', en: 'Gallery' } },
  { to: '/blog', label: { bn: 'ব্লগ ও শিশু যত্ন', en: 'Blog & Child Care Tips' } },
  { to: '/faq', label: { bn: 'সাধারণ প্রশ্ন', en: 'FAQ' } },
]
const services = [
  ...methods.map((m) => ({ to: `/services/${m.slug}`, label: m.name })),
  { to: '/services#aftercare', label: { bn: 'খৎনা-পরবর্তী পরিচর্যা', en: 'Aftercare' } },
  { to: '/free-consultation', label: { bn: 'ফ্রি পরামর্শ', en: 'Free Consultation' } },
  { to: '/book', label: { bn: 'অ্যাপয়েন্টমেন্ট নিন', en: 'Book Appointment' } },
  { to: '/contact', label: { bn: 'যোগাযোগ', en: 'Contact Us' } },
]
</script>

<template>
  <!-- Footer colour: Deep Teal #038161, as the client specified -->
  <footer class="relative overflow-hidden bg-teal text-white/85">
    <div class="absolute inset-0 pattern-stars" />

    <div class="relative border-b border-white/15">
      <div class="wrap grid items-center gap-8 py-14 lg:grid-cols-[1.2fr_1fr] lg:py-16">
        <div>
          <h2 class="text-[28px] text-white sm:text-[38px]">{{ t('বাবুর খৎনা নিয়ে প্রশ্ন আছে? আমাদের সাথে কথা বলুন।', 'Questions about your child’s circumcision? Talk to us.') }}</h2>
          <p class="mt-3 max-w-xl text-[16.5px] text-white/80">{{ t('পরামর্শ সম্পূর্ণ ফ্রি। প্রতিদিন সকাল ১১টা থেকে সন্ধ্যা ৭টা পর্যন্ত আমাদের টিম কল ও হোয়াটসঅ্যাপে উত্তর দেয়।', 'Advice is free. Our team answers calls and WhatsApp daily from 11 am to 7 pm.') }}</p>
        </div>
        <div class="flex flex-col gap-3 lg:items-end">
          <a v-magnetic="0.2" :href="site.hotlineHref" class="group inline-flex items-center gap-4 rounded-full bg-white py-2.5 pl-2.5 pr-7 text-teal transition hover:bg-mint">
            <span class="pulse-ring relative flex h-12 w-12 items-center justify-center rounded-full bg-teal text-teal"><AppIcon name="phone" :size="22" class="text-white" /></span>
            <span class="leading-tight">
              <span class="block text-[12.5px] font-bold text-slate">{{ t('আইপি হটলাইন', 'IP Hotline') }}</span>
              <span class="font-head text-[26px] font-bold sm:text-[30px]">{{ n(site.hotlineDisplay) }}</span>
            </span>
          </a>
          <a :href="site.whatsapp" target="_blank" rel="noopener" class="inline-flex items-center gap-2 font-bold text-white hover:text-white/80">
            <AppIcon name="whatsapp" :size="19" /> {{ t('হোয়াটসঅ্যাপ', 'WhatsApp') }}: {{ n(site.whatsappDisplay) }}
          </a>
        </div>
      </div>
    </div>

    <!-- four widgets of equal height -->
    <div class="wrap relative grid gap-5 py-14 sm:grid-cols-2 lg:grid-cols-4">
      <div class="flex h-full flex-col rounded-3xl bg-white/[.07] p-7 ring-1 ring-white/15">
        <BrandLogo light size="lg" class="self-start" />
        <p class="mt-5 text-[15px] leading-relaxed">{{ t(site.tagline) }}। {{ t('২০২০ সাল থেকে ১০,০০০-এরও বেশি সফল খৎনা।', 'More than 10,000 circumcisions since 2020.') }}</p>
        <div class="mt-auto flex gap-2.5 pt-6">
          <a v-for="(href, k) in site.social" :key="k" :href="href" target="_blank" rel="noopener" :aria-label="k" class="flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white transition duration-300 hover:-translate-y-1 hover:bg-white hover:text-teal">
            <AppIcon :name="k" :size="18" />
          </a>
        </div>
      </div>

      <div class="h-full rounded-3xl bg-white/[.07] p-7 ring-1 ring-white/15">
        <h3 class="text-[18px] text-white">{{ t('গুরুত্বপূর্ণ লিংক', 'Quick Links') }}</h3>
        <ul class="mt-5 space-y-2.5 text-[15px]">
          <li v-for="item in quick" :key="item.to">
            <NuxtLinkLocale :to="item.to" class="inline-flex items-center gap-2 transition hover:translate-x-1 hover:text-white"><AppIcon name="chevron" :size="13" class="text-lime" />{{ t(item.label) }}</NuxtLinkLocale>
          </li>
        </ul>
      </div>

      <div class="h-full rounded-3xl bg-white/[.07] p-7 ring-1 ring-white/15">
        <h3 class="text-[18px] text-white">{{ t('আমাদের সেবা', 'Our Services') }}</h3>
        <ul class="mt-5 space-y-2.5 text-[15px]">
          <li v-for="item in services" :key="item.to">
            <NuxtLinkLocale :to="item.to" class="inline-flex items-center gap-2 transition hover:translate-x-1 hover:text-white"><AppIcon name="chevron" :size="13" class="text-lime" />{{ t(item.label) }}</NuxtLinkLocale>
          </li>
        </ul>
      </div>

      <div class="h-full rounded-3xl bg-white/[.07] p-7 ring-1 ring-white/15">
        <h3 class="text-[18px] text-white">{{ t('যোগাযোগ', 'Contact') }}</h3>
        <ul class="mt-5 space-y-2.5 text-[15px]">
          <li><a :href="site.hotlineHref" class="inline-flex items-center gap-2.5 font-bold text-white hover:text-white/80"><AppIcon name="phone" :size="16" class="text-lime" />{{ n(site.hotlineDisplay) }}</a></li>
          <li><a :href="site.mobileHref" class="inline-flex items-center gap-2.5 hover:text-white"><AppIcon name="phone" :size="16" class="text-lime" />{{ n(site.mobileDisplay) }}</a></li>
          <li><a :href="`mailto:${site.email}`" class="inline-flex items-center gap-2.5 break-all hover:text-white"><AppIcon name="mail" :size="16" class="text-lime" />{{ site.email }}</a></li>
          <li v-for="b in branches" :key="b.slug">
            <NuxtLinkLocale :to="`/branches/${b.slug}`" class="inline-flex items-center gap-2.5 hover:text-white"><AppIcon name="map" :size="16" class="text-lime" />{{ t(b.name) }}</NuxtLinkLocale>
          </li>
          <li class="flex items-center gap-2.5"><AppIcon name="clock" :size="16" class="text-lime" />{{ t(site.hours) }}</li>
        </ul>
      </div>
    </div>

    <div class="relative border-t border-white/15">
      <div class="wrap flex flex-col items-center justify-between gap-3 py-6 text-center text-[13.5px] sm:flex-row sm:text-left">
        <p>© {{ n(String(year)) }} {{ t(site.name) }}. {{ t('সর্বস্বত্ব সংরক্ষিত।', 'All rights reserved.') }}</p>
        <div class="flex flex-wrap items-center justify-center gap-x-5 gap-y-1">
          <NuxtLinkLocale to="/privacy" class="hover:text-white">{{ t('গোপনীয়তা নীতি', 'Privacy Policy') }}</NuxtLinkLocale>
          <NuxtLinkLocale to="/terms" class="hover:text-white">{{ t('শর্তাবলি', 'Terms & Conditions') }}</NuxtLinkLocale>
          <!-- required by the Li Ador Noirrit licence -->
          <a href="https://lipighor.com" target="_blank" rel="noopener" class="text-white/60 hover:text-white">{{ t('ওয়েবফন্ট', 'Web font') }}: lipighor.com</a>
        </div>
      </div>
    </div>
  </footer>
</template>
