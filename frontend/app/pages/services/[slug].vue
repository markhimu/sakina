<script setup lang="ts">
import { methods, preparation, included, recovery } from '~/data/methods'
import { faqs } from '~/data/site'

const t = useT()
const n = useNum()
const route = useRoute()
const found = computed(() => methods.find((m) => m.slug === route.params.slug))
if (!found.value) throw createError({ statusCode: 404, statusMessage: 'Method not found', fatal: true })
const m = computed(() => found.value!)
const others = computed(() => methods.filter((x) => x.slug !== m.value.slug))
const related = computed(() => faqs.filter((f) => f.tags.some((tag) => ['pain', 'care', 'trust'].includes(tag))).slice(0, 6))
useHead({ title: () => t(m.value.name) })

const facts = computed(() => [
  { icon: 'clock', k: t('মূল প্রক্রিয়া', 'Procedure'), v: t(m.value.time) },
  { icon: 'sparkle', k: t('পরবর্তী ধাপ', 'Next step'), v: t(m.value.removal) },
  { icon: 'heart', k: t('সেরে ওঠা', 'Recovery'), v: t(m.value.recovery) },
  { icon: 'baby', k: t('উপযোগী', 'Best for'), v: t(m.value.bestFor) },
])
const precautions = computed(() => [
  t('কোনো অসুখ, অ্যালার্জি, রক্তক্ষরণজনিত সমস্যা বা নিয়মিত ওষুধ থাকলে খৎনার আগে অবশ্যই জানান।', 'Tell us beforehand about any illness, allergy, bleeding disorder or regular medicine.'),
  t('প্রতিটি পদ্ধতি সবার জন্য উপযুক্ত নয়; স্পেশালিস্ট মূল্যায়নের পর পদ্ধতি চূড়ান্ত করেন।', 'Not every method suits everyone; the specialist decides after assessment.'),
  t('চিকিৎসকের পরামর্শ ছাড়া ক্ষতস্থানের আবরণ বা ডিভাইস নিজে খোলার চেষ্টা করবেন না।', 'Never try to remove the device or the healing layer yourself.'),
  t(recovery.redFlags),
])
</script>

<template>
  <div>
    <PageHero
      :crumbs="[{ to: '/services', label: t('আমাদের সেবা', 'Our Services') }, { label: t(m.name) }]"
      :title="t(m.name)"
      :lead="t(m.tagline)"
      :image="m.image"
    >
      <div class="flex flex-wrap gap-3">
        <a href="#book-method" class="btn-teal"><AppIcon name="calendar" :size="18" /> {{ t('এই পদ্ধতিতে অ্যাপয়েন্টমেন্ট', 'Book this method') }}</a>
        <NuxtLinkLocale to="/free-consultation" class="btn-line">{{ t('ফ্রি পরামর্শ', 'Free consultation') }}</NuxtLinkLocale>
      </div>
    </PageHero>

    <section class="border-b border-line">
      <div class="wrap grid grid-cols-2 divide-line lg:grid-cols-4 lg:divide-x">
        <div v-for="f in facts" :key="f.k" v-reveal class="flex items-center gap-4 py-7 lg:px-6 lg:first:pl-0">
          <span class="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-mint text-teal"><AppIcon :name="f.icon" :size="23" /></span>
          <span><span class="block text-[13.5px] text-slate">{{ f.k }}</span><span class="font-head text-[16.5px] font-bold leading-snug text-ink">{{ f.v }}</span></span>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="wrap grid gap-14 lg:grid-cols-[1.25fr_.75fr]">
        <div class="space-y-16">
          <div>
            <h2 v-split class="h-section">{{ t('পদ্ধতি ও বিশেষত্ব', 'The method and what makes it special') }}</h2>
            <p v-for="(p, i) in m.intro" :key="i" v-reveal class="mt-5 text-[17px] leading-[1.9]">{{ t(p) }}</p>
          </div>

          <div>
            <h2 class="text-[28px]">{{ t('যেভাবে খৎনা সম্পন্ন করা হয়', 'How it is done') }}</h2>
            <ol v-reveal class="mt-6 space-y-4">
              <li v-for="(s, i) in m.steps" :key="i" data-stagger class="flex gap-5 rounded-3xl border border-line p-6">
                <span class="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-teal font-head text-[17px] font-bold text-white">{{ n(i + 1) }}</span>
                <div><h3 class="text-[19px]">{{ t(s.title) }}</h3><p class="mt-1.5 text-[15.5px]">{{ t(s.text) }}</p></div>
              </li>
            </ol>
          </div>

          <div>
            <h2 class="text-[28px]">{{ t('পদ্ধতিটির বিশেষ সুবিধা', 'Benefits') }}</h2>
            <ul v-reveal class="mt-6 grid gap-3 sm:grid-cols-2">
              <li v-for="(b, i) in m.benefits" :key="i" data-stagger class="flex gap-3 rounded-2xl bg-mint/70 px-4 py-3.5 text-[15.5px]"><AppIcon name="check" :size="18" class="mt-0.5 shrink-0 text-teal" />{{ t(b) }}</li>
            </ul>
          </div>

          <div class="grid gap-6 md:grid-cols-2">
            <div v-reveal class="rounded-3xl border border-line p-7">
              <h2 class="text-[22px]">{{ t('খৎনার আগে প্রস্তুতি', 'Before the procedure') }}</h2>
              <ul class="mt-4 space-y-3">
                <li v-for="(p, i) in preparation" :key="i" class="flex gap-3 text-[15.5px]"><AppIcon name="check" :size="18" class="mt-1 shrink-0 text-teal" />{{ t(p) }}</li>
              </ul>
            </div>
            <div v-reveal="{ delay: 0.1 }" class="rounded-3xl bg-teal p-7 text-white">
              <h2 class="text-[22px] text-white">{{ t('সেবায় যা অন্তর্ভুক্ত', 'What is included') }}</h2>
              <ul class="mt-4 space-y-3">
                <li v-for="(p, i) in included" :key="i" class="flex gap-3 text-[15.5px]"><AppIcon name="check" :size="18" class="mt-1 shrink-0 text-lime" />{{ t(p) }}</li>
              </ul>
              <p class="mt-5 text-[13.5px] text-white/75">{{ t('খরচ ও প্যাকেজ জানতে হটলাইনে কল করুন।', 'Call the hotline for prices and packages.') }}</p>
            </div>
          </div>

          <div>
            <h2 class="text-[28px]">{{ t('খৎনা-পরবর্তী যত্ন ও চিকিৎসাসেবা', 'Aftercare') }}</h2>
            <p v-for="(p, i) in m.aftercare" :key="i" v-reveal class="mt-4 text-[17px] leading-[1.9]">{{ t(p) }}</p>
            <NuxtLinkLocale to="/services#aftercare" class="link-arrow mt-4">{{ t('রিকভারির সাধারণ লক্ষণ দেখুন', 'See what is normal during recovery') }} <AppIcon name="arrow" :size="17" /></NuxtLinkLocale>
          </div>

          <div v-reveal class="rounded-3xl border border-amber-200 bg-amber-50/60 p-7">
            <h2 class="flex items-center gap-3 text-[22px]"><AppIcon name="info" :size="24" class="text-amber-600" /> {{ t('সম্ভাব্য ঝুঁকি ও সতর্কতা', 'Risks and precautions') }}</h2>
            <ul class="mt-4 space-y-3">
              <li v-for="(p, i) in precautions" :key="i" class="flex gap-3 text-[15.5px] text-ink"><span class="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" />{{ p }}</li>
            </ul>
          </div>
        </div>

        <aside class="space-y-5 lg:sticky lg:top-32 lg:self-start">
          <div v-reveal class="rounded-3xl border border-line p-7">
            <h3 class="text-[20px]">{{ t('অন্যান্য পদ্ধতি', 'Other methods') }}</h3>
            <NuxtLinkLocale v-for="o in others" :key="o.slug" :to="`/services/${o.slug}`" class="group mt-4 flex items-center gap-4">
              <span class="arch-sm h-16 w-13 shrink-0"><Pic :name="o.image" :alt="t(o.name)" sizes="60px" /></span>
              <span class="flex-1"><span class="block font-head text-[16px] font-bold text-ink group-hover:text-teal">{{ t(o.name) }}</span><span class="text-[13.5px] text-slate">{{ t(o.time) }}</span></span>
              <AppIcon name="arrow" :size="17" class="text-teal transition group-hover:translate-x-1" />
            </NuxtLinkLocale>
          </div>
          <div v-reveal class="rounded-3xl bg-mint p-7">
            <h3 class="text-[20px]">{{ t('সঠিক পদ্ধতি নিয়ে দ্বিধা?', 'Unsure which method?') }}</h3>
            <p class="mt-2 text-[15px]">{{ t('রোগীর জন্য যেটি সবচেয়ে উপযুক্ত, সেটিই সেরা পদ্ধতি। স্পেশালিস্টের সাথে ফ্রি পরামর্শ নিন।', 'The best method is the one that suits the patient. Ask our specialist, free.') }}</p>
            <NuxtLinkLocale to="/free-consultation" class="btn-teal mt-5 w-full">{{ t('ফ্রি পরামর্শ', 'Free consultation') }}</NuxtLinkLocale>
          </div>
        </aside>
      </div>
    </section>

    <section id="book-method" class="section scroll-mt-32 border-t border-line bg-mint/50">
      <div class="wrap grid gap-12 lg:grid-cols-[.9fr_1.1fr]">
        <div>
          <h2 v-split class="h-section">{{ t('সংশ্লিষ্ট প্রশ্ন ও উত্তর', 'Related questions') }}</h2>
          <div v-reveal class="mt-8"><FaqList :items="related" /></div>
        </div>
        <div v-reveal="'scale'" class="rounded-[32px] border border-line bg-white p-6 sm:p-9">
          <h3 class="text-[26px]">{{ t('অ্যাপয়েন্টমেন্ট রিকোয়েস্ট', 'Appointment request') }}</h3>
          <p class="mt-1 text-[15px] text-slate">{{ t(m.name) }}</p>
          <div class="mt-6"><BookingWizard :method="m.slug" /></div>
        </div>
      </div>
    </section>
  </div>
</template>
