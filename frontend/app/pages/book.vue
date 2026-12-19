<script setup lang="ts">
import { site } from '~/data/site'
import { preparation } from '~/data/methods'

const t = useT()
const n = useNum()
useHead({ title: () => t('অ্যাপয়েন্টমেন্ট নিন', 'Book an Appointment') })
</script>

<template>
  <div class="relative overflow-hidden">
    <div class="absolute inset-x-0 top-0 h-[420px] pattern-stars-teal" />
    <div class="wrap relative grid gap-10 py-10 lg:grid-cols-[1.3fr_.7fr] lg:py-14">
      <div>
        <nav class="flex items-center gap-2 text-[14px] text-slate" :aria-label="t('ব্রেডক্রাম্ব', 'Breadcrumb')">
          <NuxtLinkLocale to="/" class="hover:text-teal">{{ t('হোম', 'Home') }}</NuxtLinkLocale>
          <AppIcon name="chevron" :size="13" />
          <span class="font-bold text-teal">{{ t('অ্যাপয়েন্টমেন্ট', 'Appointment') }}</span>
        </nav>
        <h1 v-split="'now'" class="mt-5 text-[34px] sm:text-[46px]">{{ t('অনলাইনে অ্যাপয়েন্টমেন্ট রিকোয়েস্ট', 'Request an appointment online') }}</h1>
        <p v-reveal class="lead mt-3 max-w-2xl">{{ t('শাখা, ডাক্তার, তারিখ ও সময় বেছে নিন। রিকোয়েস্ট পাওয়ার পর আমাদের টিম কল করে অ্যাপয়েন্টমেন্ট কনফার্ম করবে।', 'Choose a branch, doctor, date and time. Once we receive your request, our team calls to confirm the appointment.') }}</p>
        <div v-reveal="'scale'" class="mt-8 rounded-[32px] border border-line bg-white p-6 shadow-[0_40px_90px_-50px_rgba(1,61,47,.5)] sm:p-10">
          <BookingWizard />
        </div>
      </div>
      <aside class="space-y-5 lg:pt-36">
        <div v-reveal class="rounded-3xl border border-line bg-white p-7">
          <h2 class="text-[20px]">{{ t('রিকোয়েস্ট থেকে কনফার্মেশন', 'From request to confirmation') }}</h2>
          <ol class="mt-4 space-y-3 text-[15px]">
            <li class="flex gap-3"><span class="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-teal text-[13px] font-bold text-white">{{ n(1) }}</span>{{ t('অনলাইনে রিকোয়েস্ট পাঠান, রেফারেন্স নম্বর পাবেন', 'Send your request and get a reference number') }}</li>
            <li class="flex gap-3"><span class="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-teal text-[13px] font-bold text-white">{{ n(2) }}</span>{{ t('আমাদের টিম কল করে সময় ও পদ্ধতি নিশ্চিত করে', 'Our team calls to confirm the time and method') }}</li>
            <li class="flex gap-3"><span class="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-teal text-[13px] font-bold text-white">{{ n(3) }}</span>{{ t('SMS বা হোয়াটসঅ্যাপে কনফার্মেশন পাবেন', 'You receive the confirmation by SMS or WhatsApp') }}</li>
          </ol>
        </div>
        <div v-reveal class="rounded-3xl bg-teal p-7 text-white">
          <p class="text-[14.5px] text-white/80">{{ t('সরাসরি কথা বলতে চান?', 'Rather talk to us?') }}</p>
          <a :href="site.hotlineHref" class="mt-1 block font-head text-[28px] font-bold leading-tight">{{ n(site.hotlineDisplay) }}</a>
          <p class="text-[13.5px] text-white/75">{{ t('আইপি হটলাইন', 'IP Hotline') }} · {{ t(site.hours) }}</p>
          <a :href="site.whatsapp" target="_blank" rel="noopener" class="btn-white mt-5 w-full"><AppIcon name="whatsapp" :size="18" /> WhatsApp</a>
        </div>
        <div v-reveal class="rounded-3xl border border-line bg-white p-7">
          <h2 class="text-[20px]">{{ t('খৎনার আগে প্রস্তুতি', 'Before you come') }}</h2>
          <ul class="mt-4 space-y-3">
            <li v-for="(p, i) in preparation" :key="i" class="flex gap-3 text-[15px]"><AppIcon name="check" :size="18" class="mt-1 shrink-0 text-teal" />{{ t(p) }}</li>
          </ul>
        </div>
      </aside>
    </div>
  </div>
</template>
