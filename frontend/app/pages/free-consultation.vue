<script setup lang="ts">
import { site, faqs } from '~/data/site'

const t = useT()
const n = useNum()
useHead({ title: () => t('ফ্রি পরামর্শ', 'Free Consultation') })
const picks = faqs.filter((f) => f.tags.some((x) => ['age', 'pain', 'doctors', 'visit'].includes(x)))
</script>

<template>
  <div>
    <PageHero
      :crumbs="[{ label: t('ফ্রি পরামর্শ', 'Free Consultation') }]"
      :title="t('প্রশ্ন যত ছোটই হোক, পরামর্শ সম্পূর্ণ ফ্রি', 'However small the question, advice is free')"
      :lead="t('কোন বয়সে, কোন পদ্ধতিতে, কী প্রস্তুতি—নাম ও নম্বর দিন, আমাদের টিম আপনার পছন্দের সময়ে কল করে বুঝিয়ে বলবে।', 'Which age, which method, how to prepare: leave your name and number and our team will call at a time that suits you.')"
      image="shonir-akhra-03"
    >
      <a :href="site.hotlineHref" class="group inline-flex items-center gap-4 rounded-full border border-line bg-white py-2 pl-2 pr-6 transition hover:border-teal">
        <span class="pulse-ring relative flex h-12 w-12 items-center justify-center rounded-full bg-teal text-teal"><AppIcon name="phone" :size="21" class="text-white" /></span>
        <span class="leading-tight"><span class="block text-[12.5px] text-slate">{{ t('আইপি হটলাইন', 'IP Hotline') }}</span><span class="font-head text-[22px] font-bold text-ink">{{ n(site.hotlineDisplay) }}</span></span>
      </a>
    </PageHero>
    <section class="section">
      <div class="wrap grid gap-12 lg:grid-cols-[.95fr_1.05fr]">
        <div v-reveal="'scale'" class="self-start rounded-[32px] border border-line bg-white p-7 shadow-[0_40px_90px_-50px_rgba(1,61,47,.5)] sm:p-10">
          <h2 class="text-[26px]">{{ t('আমরা আপনাকে কল করব', 'We’ll call you back') }}</h2>
          <p class="mt-1 text-[15.5px] text-slate">{{ t('সকাল ১১টা – সন্ধ্যা ৭টার মধ্যে, আপনার পছন্দের সময়ে।', 'Between 11 am and 7 pm, at the time you prefer.') }}</p>
          <div class="mt-7"><ConsultForm /></div>
        </div>
        <div>
          <h2 v-split class="h-section">{{ t('পরামর্শের আগে জেনে নিন', 'Good to know first') }}</h2>
          <div v-reveal class="mt-8"><FaqList :items="picks" /></div>
        </div>
      </div>
    </section>
  </div>
</template>
