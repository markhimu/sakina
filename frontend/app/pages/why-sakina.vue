<script setup lang="ts">
import { pillars, childModel, humanitarian } from '~/data/about'

const t = useT()
useHead({ title: () => t('কেন সাকিনা', 'Why Choose Sakina') })

// Device methods vs conventional surgery, from the clinic's method content.
const rows = computed(() => [
  { k: t('সেলাই', 'Stitches'), a: t('সুঁই-সুতার সেলাই লাগে না', 'No needle-and-thread stitches'), b: t('সেলাই লাগে', 'Needed') },
  { k: t('ব্যান্ডেজ', 'Bandage'), a: t('সাধারণত লাগে না', 'Usually none'), b: t('নিয়মিত বদলাতে হয়', 'Changed regularly') },
  { k: t('অ্যানেস্থেসিয়া', 'Anaesthesia'), a: t('লোকাল; সাধারণত অজ্ঞান করতে হয় না', 'Local; usually no full anaesthesia'), b: t('পরিস্থিতিভেদে', 'Depends') },
  { k: t('হাঁটাচলা', 'Walking'), a: t('খৎনার পর স্বাভাবিকভাবে', 'Normally, straight after'), b: t('বিশ্রাম প্রয়োজন', 'Rest needed') },
  { k: t('গোসল', 'Bathing'), a: t('ডিভাইস পরা অবস্থাতেই', 'With the device on'), b: t('কয়েক দিন সীমিত', 'Limited for days') },
  { k: t('বাবা-মা', 'Parents'), a: t('ওটিতে পাশে থাকার সুযোগ', 'Can stay in the theatre'), b: t('সাধারণত নয়', 'Usually not') },
])
</script>

<template>
  <div>
    <PageHero
      :crumbs="[{ to: '/about', label: t('আমাদের সম্পর্কে', 'About Us') }, { label: t('কেন সাকিনা', 'Why Choose Sakina') }]"
      :title="t('আমাদের দক্ষতা সব পদ্ধতিতে, অগ্রাধিকার আপনার নিরাপত্তায়', 'Skilled in every method, focused on your child’s safety')"
      :lead="t('১০,০০০-এরও বেশি খৎনার অভিজ্ঞতা, আধুনিক প্রযুক্তি, অভিজ্ঞ স্পেশালিস্ট এবং যত্নশীল সেবার সমন্বয়ে প্রতিটি খৎনাকে নিরাপদ ও স্বস্তিদায়ক অভিজ্ঞতায় পরিণত করতে আমরা প্রতিশ্রুতিবদ্ধ।', 'With more than 10,000 procedures behind us, modern technology, experienced specialists and attentive care, we are committed to making every circumcision safe and comfortable.')"
      image="banasree-01"
    />

    <!-- five foundations -->
    <section class="section">
      <div class="wrap">
        <h2 v-split class="h-section max-w-2xl">{{ t('সাকিনার সেবা দর্শনের পাঁচটি ভিত্তি', 'The five foundations of our care') }}</h2>
        <div v-reveal class="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          <div v-for="(p, i) in pillars" :key="i" data-stagger class="rounded-3xl border border-line p-6 transition duration-500 hover:-translate-y-1 hover:border-teal/40">
            <span class="flex h-12 w-12 items-center justify-center rounded-2xl bg-teal text-white"><AppIcon :name="p.icon" :size="24" /></span>
            <h3 class="mt-5 text-[20px]">{{ t(p.title) }}</h3>
            <p class="mt-2 text-[15px]">{{ t(p.text) }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- device vs conventional -->
    <section class="section border-y border-line bg-mint/60">
      <div class="wrap">
        <h2 v-split class="h-section max-w-2xl">{{ t('আধুনিক ডিভাইস পদ্ধতি বনাম প্রচলিত খৎনা', 'Modern device methods vs conventional surgery') }}</h2>
        <div v-reveal class="mt-10 overflow-x-auto rounded-3xl border border-line bg-white">
          <table class="w-full min-w-[560px] text-left text-[15.5px]">
            <thead>
              <tr class="font-head">
                <th class="p-5 sm:p-6" scope="col"><span class="sr-only">{{ t('বিষয়', 'Topic') }}</span></th>
                <th class="bg-teal p-5 text-white sm:p-6" scope="col">{{ t('সাকিনার ডিভাইস পদ্ধতি', 'Sakina device methods') }}</th>
                <th class="p-5 text-slate sm:p-6" scope="col">{{ t('প্রচলিত সার্জারি', 'Conventional surgery') }}</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="r in rows" :key="r.k" class="border-t border-line">
                <th scope="row" class="p-5 font-head font-bold text-ink sm:p-6">{{ r.k }}</th>
                <td class="bg-teal/[.04] p-5 font-bold text-teal sm:p-6"><span class="flex items-center gap-2"><AppIcon name="check" :size="17" class="shrink-0" />{{ r.a }}</span></td>
                <td class="p-5 sm:p-6">{{ r.b }}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p class="mt-4 text-[14px] text-slate">{{ t('বিষয়গুলো পদ্ধতি, বয়স ও শারীরিক অবস্থাভেদে আলাদা হতে পারে; চূড়ান্ত পরামর্শ চিকিৎসকের।', 'Details vary with method, age and health; the doctor gives the final advice.') }}</p>
      </div>
    </section>

    <!-- child-friendly model -->
    <section class="section">
      <div class="wrap grid items-center gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20">
        <div>
          <h2 v-split class="h-section">{{ t('ভয় থেকে সাহসে: শিশুবান্ধব সেবা মডেল', 'From fear to courage: our child-friendly model') }}</h2>
          <p v-reveal class="lead mt-4">{{ t('শিশুর শারীরিক নিরাপত্তার পাশাপাশি তার মানসিক নিরাপত্তাও সমান গুরুত্বপূর্ণ।', 'A child’s emotional safety matters as much as physical safety.') }}</p>
          <ul v-reveal class="mt-8 divide-y divide-line">
            <li v-for="(c, i) in childModel" :key="i" data-stagger class="flex gap-5 py-5 first:pt-0">
              <span class="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-mint text-teal"><AppIcon :name="c.icon" :size="22" /></span>
              <div><h3 class="text-[19px]">{{ t(c.title) }}</h3><p class="mt-1 text-[15.5px]">{{ t(c.text) }}</p></div>
            </li>
          </ul>
        </div>
        <div class="grid grid-cols-2 gap-4">
          <div v-reveal="'clip'" class="arch aspect-[3/4]"><Pic name="banasree-04" :alt="t('বনশ্রী শাখার খেলার জায়গা', 'Play area, Banasree')" sizes="(min-width:1024px) 280px, 45vw" /></div>
          <div v-reveal="'clip'" class="arch mt-14 aspect-[3/4]"><Pic name="mirpur-06" :alt="t('মিরপুর শাখায় খেলছে একটি শিশু', 'A child playing at the Mirpur branch')" sizes="(min-width:1024px) 280px, 45vw" /></div>
        </div>
      </div>
    </section>

    <!-- humanitarian -->
    <section class="section relative overflow-hidden bg-teal text-white">
      <div class="absolute inset-0 pattern-stars" />
      <div class="wrap relative grid gap-10 lg:grid-cols-[.9fr_1.1fr]">
        <div>
          <h2 v-split class="h-section text-white">{{ t(humanitarian.title) }}</h2>
          <p class="mt-4 text-[17px] text-white/85">{{ t(humanitarian.lead) }}</p>
        </div>
        <ul v-reveal class="grid gap-3 sm:grid-cols-2">
          <li v-for="(h, i) in humanitarian.items" :key="i" data-stagger class="flex gap-3 rounded-2xl bg-white/10 p-5 ring-1 ring-white/15">
            <AppIcon name="heart" :size="20" class="mt-0.5 shrink-0 text-lime" />
            <span class="text-[15.5px]">{{ t(h) }}</span>
          </li>
        </ul>
      </div>
    </section>
    <CtaBand />
  </div>
</template>
