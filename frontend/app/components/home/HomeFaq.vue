<script setup lang="ts">
import { faqs, site } from '~/data/site'

const t = useT()
const n = useNum()
const homeFaqs = faqs.filter((f) => f.tags.includes('home'))
</script>

<template>
  <section class="section border-t border-line">
    <div class="wrap grid gap-12 lg:grid-cols-[1.15fr_.85fr] lg:gap-16">
      <div>
        <h2 v-split class="h-section">{{ t('সাধারণ প্রশ্ন ও উত্তর', 'Frequently asked questions') }}</h2>
        <div v-reveal class="mt-8"><FaqList :items="homeFaqs" /></div>
        <NuxtLinkLocale to="/faq" class="link-arrow mt-6">{{ t('সব প্রশ্ন দেখুন', 'See all questions') }} <AppIcon name="arrow" :size="17" /></NuxtLinkLocale>
      </div>
      <aside class="space-y-5 lg:sticky lg:top-32 lg:self-start">
        <div v-reveal class="rounded-3xl bg-teal p-8 text-white pattern-stars">
          <h3 class="text-[24px] text-white">{{ t('অ্যাপয়েন্টমেন্ট নিন', 'Book an appointment') }}</h3>
          <p class="mt-2 text-[15.5px] text-white/85">{{ t('শাখা, ডাক্তার, তারিখ ও সময় বেছে নিয়ে অনলাইনে রিকোয়েস্ট পাঠান। আমাদের টিম কল করে কনফার্ম করবে।', 'Choose a branch, doctor, date and time and send your request online. Our team will call to confirm.') }}</p>
          <NuxtLinkLocale to="/book" class="btn-white mt-6 w-full"><AppIcon name="calendar" :size="18" /> {{ t('অ্যাপয়েন্টমেন্ট নিন', 'Book Appointment') }}</NuxtLinkLocale>
        </div>
        <div v-reveal class="rounded-3xl border border-line p-8">
          <h3 class="text-[22px]">{{ t('ফ্রি পরামর্শ', 'Free consultation') }}</h3>
          <p class="mt-2 text-[15.5px]">{{ t('কোন পদ্ধতি, কোন বয়স, কী প্রস্তুতি—আমাদের টিম ফোনে বুঝিয়ে বলবে।', 'Which method, what age, how to prepare: our team will explain by phone.') }}</p>
          <NuxtLinkLocale to="/free-consultation" class="btn-line mt-6 w-full">{{ t('আমাকে কল করুন', 'Call me back') }}</NuxtLinkLocale>
          <a :href="site.hotlineHref" class="mt-4 flex items-center justify-center gap-2 font-bold text-teal"><AppIcon name="phone" :size="17" /> {{ t('আইপি হটলাইন', 'IP Hotline') }}: {{ n(site.hotlineDisplay) }}</a>
        </div>
      </aside>
    </div>
  </section>
</template>
