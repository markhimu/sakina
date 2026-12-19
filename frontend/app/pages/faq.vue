<script setup lang="ts">
import { faqs, site } from '~/data/site'

const t = useT()
const n = useNum()
useHead({ title: () => t('সাধারণ প্রশ্ন ও উত্তর', 'Frequently Asked Questions') })

const groups = computed(() => [
  { key: 'procedure', title: t('খৎনা ও ব্যথা', 'The procedure and pain'), items: faqs.filter((f) => f.tags.some((x) => ['age', 'pain', 'ot'].includes(x))) },
  { key: 'care', title: t('খৎনার পর পরিচর্যা', 'Aftercare'), items: faqs.filter((f) => f.tags.includes('care')) },
  { key: 'trust', title: t('আস্থা, ডিভাইস ও ডাক্তার', 'Trust, devices and doctors'), items: faqs.filter((f) => f.tags.some((x) => ['trust', 'doctors'].includes(x))) },
  { key: 'visit', title: t('শাখা, খরচ ও ভিজিট', 'Branches, cost and visits'), items: faqs.filter((f) => f.tags.some((x) => ['branches', 'price', 'visit'].includes(x))) },
])
useHead(() => ({
  script: [{ type: 'application/ld+json', innerHTML: JSON.stringify({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map((f) => ({ '@type': 'Question', name: t(f.q), acceptedAnswer: { '@type': 'Answer', text: t(f.a) } })) }) }],
}))
</script>

<template>
  <div>
    <PageHero
      :crumbs="[{ label: t('সাধারণ প্রশ্ন', 'FAQ') }]"
      :title="t('অভিভাবকরা যা জানতে চান', 'What parents ask us')"
      :lead="t('খৎনার বয়স, ব্যথা, পরিচর্যা, ডিভাইস, খরচ ও শাখা নিয়ে সবচেয়ে বেশি জিজ্ঞাসিত প্রশ্নের উত্তর।', 'Answers to the most common questions about age, pain, aftercare, devices, cost and branches.')"
    />
    <section class="section">
      <div class="wrap grid gap-12 lg:grid-cols-[.32fr_1fr]">
        <nav class="hidden lg:block" :aria-label="t('প্রশ্নের বিভাগ', 'Question groups')">
          <ul class="sticky top-36 space-y-2">
            <li v-for="g in groups" :key="g.key"><a :href="`#${g.key}`" class="block rounded-xl px-4 py-2.5 font-bold text-ink transition hover:bg-mint hover:text-teal">{{ g.title }}</a></li>
          </ul>
        </nav>
        <div class="space-y-14">
          <div v-for="(g, i) in groups" :id="g.key" :key="g.key" class="scroll-mt-36">
            <h2 class="text-[26px]">{{ g.title }}</h2>
            <div v-reveal class="mt-5"><FaqList :items="g.items" :first="i === 0" /></div>
          </div>
          <div v-reveal class="rounded-3xl bg-teal p-8 text-white">
            <h2 class="text-[24px] text-white">{{ t('আপনার প্রশ্নের উত্তর পাননি?', 'Didn’t find your answer?') }}</h2>
            <p class="mt-2 text-white/85">{{ t('আমাদের টিম প্রতিদিন সকাল ১১টা থেকে সন্ধ্যা ৭টা পর্যন্ত কল ও হোয়াটসঅ্যাপে উত্তর দেয়।', 'Our team answers calls and WhatsApp daily, 11 am – 7 pm.') }}</p>
            <div class="mt-6 flex flex-wrap gap-3">
              <a :href="site.hotlineHref" class="btn-white"><AppIcon name="phone" :size="18" /> {{ n(site.hotlineDisplay) }}</a>
              <NuxtLinkLocale to="/free-consultation" class="btn-line-light">{{ t('ফ্রি পরামর্শ', 'Free consultation') }}</NuxtLinkLocale>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
