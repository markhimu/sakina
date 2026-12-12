<script setup lang="ts">
import { site, branches } from '~/data/site'
const n = useNum()
useHead({ title: () => 'Book Appointment' })

const bring = computed(() => [
  'বাবুকে গোসল করিয়ে ঢিলেঢালা জামা পরিয়ে আনুন',
  'হালকা খাবার খাইয়ে আনুন',
  'প্রিয় খেলনা বা বই সাথে রাখুন',
  'কোনো অসুখ বা ওষুধ চললে আগেই জানান',
])
</script>

<template>
  <div class="relative overflow-hidden bg-mint pattern-stars-teal">
    <Ribbon variant="hero" class="pointer-events-none absolute inset-x-0 top-0 h-[600px] w-full" />
    <div class="wrap relative grid gap-12 py-14 lg:grid-cols-[1.25fr_.75fr] lg:py-20">
      <div>
        <nav class="flex items-center gap-2 text-[14px] text-slate" aria-label="Breadcrumb">
          <NuxtLink to="/" class="hover:text-teal">Home</NuxtLink>
          <AppIcon name="chevron" :size="14" />
          <span class="text-teal">Appointment</span>
        </nav>
        <h1 v-split="'now'" class="mt-5 text-[38px] sm:text-[52px]">Sakina Health Center-এ Appointment নিন</h1>
        <p v-reveal class="lead mt-4 max-w-2xl">তথ্যগুলো দিন, আমাদের টিম কল করে সময় ও Method নিশ্চিত করবে।</p>
        <div v-reveal="'scale'" class="mt-10 rounded-[36px] bg-white p-6 shadow-[0_50px_100px_-50px_rgba(1,61,47,.55)] sm:p-10">
          <BookingForm />
        </div>
      </div>
      <aside class="space-y-6 lg:pt-28">
        <div v-reveal class="rounded-[32px] bg-teal p-8 text-white pattern-stars">
          <p class="text-[15px] text-white/75">সরাসরি কথা বলতে চান?</p>
          <a :href="site.phoneHref" class="mt-2 block font-head text-[32px] font-bold leading-none">{{ n(site.phone) }}</a>
          <a :href="site.whatsapp" target="_blank" rel="noopener" class="btn-white mt-6 w-full"><AppIcon name="whatsapp" :size="19" /> WhatsApp</a>
        </div>
        <div v-reveal class="rounded-[32px] bg-white p-8">
          <h2 class="text-[22px]">Before You Come</h2>
          <ul class="mt-4 space-y-3">
            <li v-for="b in bring" :key="b" class="flex gap-3 text-[16px]"><AppIcon name="check" :size="19" class="mt-1 text-teal" />{{ b }}</li>
          </ul>
        </div>
        <div v-reveal class="rounded-[32px] bg-white p-8">
          <h2 class="text-[22px]">Our Branches</h2>
          <ul class="mt-4 space-y-4">
            <li v-for="b in branches" :key="b.slug" class="text-[15px] leading-snug"><strong class="block font-head text-[17px] text-ink">{{ b.name }}</strong>{{ b.address }}</li>
          </ul>
        </div>
      </aside>
    </div>
  </div>
</template>
