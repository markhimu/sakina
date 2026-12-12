<script setup lang="ts">
import { site, faqs } from '~/data/site'
const n = useNum()
useHead({ title: () => 'Free Consultation' })
</script>

<template>
  <div>
    <PageHero
      crumb="Free Consultation"
      title="প্রশ্ন যত ছোটই হোক, Consultation একদম Free"
      lead="কোন বয়সে, কোন Method-এ, কী প্রস্তুতি — আমাদের টিম ফোনে বা WhatsApp-এ সব বুঝিয়ে বলবে।"
      image="mother-baby-smile"
    >
      <a :href="site.phoneHref" class="group inline-flex items-center gap-4 rounded-full bg-white py-2.5 pl-2.5 pr-7 shadow-lg transition hover:bg-teal hover:text-white">
        <span class="pulse-ring relative flex h-12 w-12 items-center justify-center rounded-full bg-teal text-teal"><AppIcon name="phone" :size="21" class="text-white" /></span>
        <span class="font-head text-[24px] font-bold text-ink group-hover:text-white">{{ n(site.phone) }}</span>
      </a>
    </PageHero>
    <section class="py-24 lg:py-28">
      <div class="wrap grid gap-14 lg:grid-cols-[.9fr_1.1fr]">
        <div v-reveal="'scale'" class="self-start rounded-[36px] bg-white p-7 shadow-[0_50px_100px_-50px_rgba(1,61,47,.55)] ring-1 ring-line sm:p-10">
          <h2 class="text-[30px]">We’ll Call You</h2>
          <p class="mt-1 text-[16px]">নাম আর নম্বর দিন, পছন্দের সময়ে কল পাবেন।</p>
          <div class="mt-7"><ConsultForm /></div>
        </div>
        <div>
          <h2 v-split class="h-section">অভিভাবকরা যা জানতে চান</h2>
          <div v-reveal class="mt-8"><FaqList :items="faqs" /></div>
        </div>
      </div>
    </section>
  </div>
</template>
