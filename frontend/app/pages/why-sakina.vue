<script setup lang="ts">
import { faqs } from '~/data/site'
useHead({ title: () => 'Why Sakina' })

const rows = computed(() => [
  { k: 'Duration', a: '5–20 মিনিট', b: 'তুলনামূলক বেশি' },
  { k: 'Bleeding', a: 'নেই বললেই চলে', b: 'থাকে' },
  { k: 'Stitches', a: 'লাগে না', b: 'লাগে' },
  { k: 'Bandage', a: 'লাগে না', b: 'নিয়মিত বদলাতে হয়' },
  { k: 'Walking', a: 'সাথে সাথেই', b: 'কয়েক দিন বিশ্রাম' },
  { k: 'Bathing', a: 'করা যায়', b: 'কয়েক দিন নিষেধ' },
])
</script>

<template>
  <div>
    <PageHero
      crumb="Why Sakina"
      title="Circumcision Only, Every Day. তাই এত নিশ্চিন্ত।"
      lead="একটি কাজই হাজারবার করলে হাত হয় নিখুঁত। সাকিনায় প্রতিদিনের কাজ শুধুই খৎনা।"
      image="boy-teen"
    />
    <HomeWhy class="pt-24 lg:pt-32" />

    <!-- comparison -->
    <section class="bg-mint py-24 lg:py-32">
      <div class="wrap">
        <h2 v-split class="h-section max-w-2xl">Device Method বনাম প্রচলিত খৎনা</h2>
        <div v-reveal class="mt-12 overflow-hidden rounded-[32px] bg-white shadow-[0_40px_80px_-50px_rgba(1,61,47,.5)]">
          <table class="w-full text-left text-[16px]">
            <thead>
              <tr class="font-head text-[18px]">
                <th class="p-5 sm:p-7" scope="col"><span class="sr-only">বিষয়</span></th>
                <th class="bg-teal p-5 text-white sm:p-7" scope="col">সাকিনার Device Method</th>
                <th class="p-5 text-slate sm:p-7" scope="col">Conventional Surgery</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="r in rows" :key="r.k" class="border-t border-line">
                <th scope="row" class="p-5 font-head font-semibold text-ink sm:p-7">{{ r.k }}</th>
                <td class="bg-teal/[.04] p-5 font-semibold text-teal sm:p-7"><span class="flex items-center gap-2"><AppIcon name="check" :size="18" />{{ r.a }}</span></td>
                <td class="p-5 sm:p-7">{{ r.b }}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p class="mt-4 text-[14px] text-slate">সময় ও সেরে ওঠা বয়স ও শারীরিক অবস্থাভেদে আলাদা হতে পারে।</p>
      </div>
    </section>

    <HomeJourney />

    <section class="py-24 lg:py-32">
      <div class="wrap max-w-4xl">
        <h2 v-split class="h-section">Common Questions</h2>
        <div v-reveal class="mt-10"><FaqList :items="faqs" /></div>
      </div>
    </section>
    <CtaBand />
  </div>
</template>
