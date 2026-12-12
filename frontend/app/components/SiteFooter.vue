<script setup lang="ts">
import { site, methods, branches } from '~/data/site'

const quick = [
  { to: '/about', label: 'About Sakina' },
  { to: '/why-sakina', label: 'Why Sakina' },
  { to: '/doctors', label: 'Our Doctors' },
  { to: '/branches', label: 'Branches' },
  { to: '/videos', label: 'Videos' },
  { to: '/blog', label: 'Blog' },
]
const services = [
  ...methods.map((m) => ({ to: `/services/${m.slug}`, label: m.name })),
  { to: '/free-consultation', label: 'Free Consultation' },
  { to: '/book', label: 'Book Appointment' },
  { to: '/reviews', label: 'Parents’ Voices' },
]
const n = useNum()
const year = new Date().getFullYear()
</script>

<template>
  <footer class="relative overflow-hidden bg-teal-night text-white/75">
    <div class="absolute inset-0 pattern-stars opacity-60" />
    <!-- call band -->
    <div class="relative border-b border-white/10">
      <div class="wrap grid items-center gap-10 py-16 lg:grid-cols-[1.2fr_1fr] lg:py-20">
        <div>
          <h2 v-split class="text-[34px] text-white sm:text-[46px]">বাবুর খৎনা নিয়ে প্রশ্ন আছে? একবার কথা বলুন।</h2>
          <p class="mt-4 max-w-xl text-[17px] text-white/70">Consultation সম্পূর্ণ ফ্রি। আমাদের টিম প্রতিদিন Call ও WhatsApp-এ উত্তর দেয়।</p>
        </div>
        <div class="flex flex-col gap-4 lg:items-end">
          <a v-magnetic="0.2" :href="site.phoneHref" class="group inline-flex items-center gap-4 rounded-full bg-white py-3 pl-3 pr-8 text-teal transition hover:bg-lime">
            <span class="pulse-ring relative flex h-14 w-14 items-center justify-center rounded-full bg-teal text-white"><AppIcon name="phone" :size="24" /></span>
            <span class="font-head text-[28px] font-bold leading-none sm:text-[34px]">{{ n(site.phone) }}</span>
          </a>
          <a :href="site.whatsapp" target="_blank" rel="noopener" class="inline-flex items-center gap-2 font-head text-[17px] font-semibold text-lime hover:text-white">
            <AppIcon name="whatsapp" :size="20" /> WhatsApp-এ মেসেজ দিন
          </a>
        </div>
      </div>
    </div>

    <!-- four widgets, equal height: each card stretches to the tallest in its row -->
    <div class="wrap relative grid gap-5 py-16 sm:grid-cols-2 lg:grid-cols-4">
      <div class="flex h-full flex-col rounded-[28px] bg-white/[.04] p-7 ring-1 ring-white/10">
        <BrandLogo light compact />
        <p class="mt-5 text-[15px] leading-relaxed">{{ site.tagline }}। 2020 সালে লালবাগের ছোট্ট একটি কক্ষ থেকে শুরু, আজ ঢাকায় 3টি শাখা।</p>
        <div class="mt-auto flex gap-2.5 pt-6">
          <a
            v-for="(href, k) in site.social" :key="k" :href="href" target="_blank" rel="noopener" :aria-label="k"
            class="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition duration-300 hover:-translate-y-1 hover:bg-green"
          >
            <AppIcon :name="k" :size="18" />
          </a>
        </div>
      </div>

      <div class="h-full rounded-[28px] bg-white/[.04] p-7 ring-1 ring-white/10">
        <h3 class="font-head text-[19px] text-white">Quick Links</h3>
        <ul class="mt-5 space-y-3 text-[15.5px]">
          <li v-for="item in quick" :key="item.to">
            <NuxtLink :to="item.to" class="inline-flex items-center gap-2 transition hover:translate-x-1 hover:text-lime"><AppIcon name="chevron" :size="14" class="text-lime" />{{ item.label }}</NuxtLink>
          </li>
        </ul>
      </div>

      <div class="h-full rounded-[28px] bg-white/[.04] p-7 ring-1 ring-white/10">
        <h3 class="font-head text-[19px] text-white">Our Services</h3>
        <ul class="mt-5 space-y-3 text-[15.5px]">
          <li v-for="item in services" :key="item.to">
            <NuxtLink :to="item.to" class="inline-flex items-center gap-2 transition hover:translate-x-1 hover:text-lime"><AppIcon name="chevron" :size="14" class="text-lime" />{{ item.label }}</NuxtLink>
          </li>
        </ul>
      </div>

      <div class="h-full rounded-[28px] bg-white/[.04] p-7 ring-1 ring-white/10">
        <h3 class="font-head text-[19px] text-white">Contact</h3>
        <ul class="mt-5 space-y-3 text-[15.5px]">
          <li><a :href="site.phoneHref" class="inline-flex items-center gap-2.5 hover:text-lime"><AppIcon name="phone" :size="17" class="text-lime" />{{ site.phone }}</a></li>
          <li><a :href="site.whatsapp" target="_blank" rel="noopener" class="inline-flex items-center gap-2.5 hover:text-lime"><AppIcon name="whatsapp" :size="17" class="text-lime" />WhatsApp</a></li>
          <li><a :href="`mailto:${site.email}`" class="inline-flex items-center gap-2.5 break-all hover:text-lime"><AppIcon name="mail" :size="17" class="text-lime" />{{ site.email }}</a></li>
          <li v-for="b in branches" :key="b.slug">
            <NuxtLink :to="`/branches#${b.slug}`" class="inline-flex items-center gap-2.5 hover:text-lime"><AppIcon name="map" :size="17" class="text-lime" />{{ b.name }}</NuxtLink>
          </li>
        </ul>
      </div>
    </div>

    <div class="relative border-t border-white/10">
      <div class="wrap flex flex-col items-center justify-between gap-3 py-6 text-[14px] sm:flex-row">
        <p>© {{ year }} {{ site.name }}. All rights reserved.</p>
        <div class="flex gap-6">
          <NuxtLink to="/privacy" class="hover:text-white">Privacy Policy</NuxtLink>
          <NuxtLink to="/terms" class="hover:text-white">Terms & Conditions</NuxtLink>
        </div>
      </div>
    </div>
  </footer>
</template>
