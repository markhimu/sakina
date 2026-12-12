<script setup lang="ts">
import { stats } from '~/data/site'
const n = useNum()
useHead({ title: () => 'About Us' })

const milestones = computed(() => [
  { year: n(2020), title: 'লালবাগে যাত্রা শুরু', text: 'একটি ছোট্ট কক্ষ, একটি লক্ষ্য: নিরাপদ, ব্যথা যতটা সম্ভব কম, রক্তপাতহীন, সেলাই ও ব্যান্ডেজমুক্ত খৎনা।' },
  { year: '3,500+', title: 'নবজাতক থেকে 4 বছরের শিশু', text: 'সবচেয়ে বেশি খৎনা হয়েছে এই বয়সে, যখন ক্ষত সবচেয়ে দ্রুত শুকায়।' },
  { year: '7,000+', title: '6 বছরে সফল খৎনা', text: '4–7 বছরের 2,500 শিশু আর 7 বছরের বেশি বয়সী 1,000-এর বেশি রোগী।' },
  { year: n(3), title: 'ঢাকায় তিনটি শাখা', text: 'মিরপুর, শনির আখড়া আর সবশেষে বনশ্রী।' },
])
</script>

<template>
  <div>
    <PageHero
      crumb="About Us"
      title="যেভাবে আমাদের যাত্রা শুরু হয়েছিল"
      lead="বাংলাদেশে প্রথমবারের মতো শুধুমাত্র খৎনা সেবা নিয়ে গড়ে ওঠা প্রতিষ্ঠান। আধুনিক প্রযুক্তি, চিকিৎসাবিজ্ঞান আর আন্তরিকতার মেলবন্ধন।"
      image="parents-newborn"
      position="35% center"
    />

    <!-- story -->
    <section class="py-24 lg:py-32">
      <div class="wrap grid gap-14 lg:grid-cols-[1fr_1fr] lg:gap-20">
        <div v-reveal class="space-y-5 text-[18px] leading-[1.9]">
          <p data-stagger class="font-head text-[28px] font-semibold leading-snug text-ink sm:text-[32px]">সাকিনা শব্দের অর্থ প্রশান্তি। খৎনার দিনে প্রতিটি পরিবার যেন সেই প্রশান্তি পায়, এটাই আমাদের নামের প্রতিশ্রুতি।</p>
          <p data-stagger>2020 সালে লালবাগের একটি ছোট্ট পরিসর থেকে আমাদের যাত্রা শুরু। লক্ষ্য ছিল একটাই: এমন একটি Method যা নিরাপদ, ব্যথামুক্ত (যতটা সম্ভব কমানো যায়), রক্তপাতহীন, সেলাই ও ব্যান্ডেজমুক্ত।</p>
          <p data-stagger>আজ 6 বছর পেরিয়ে আমরা হাজারো পরিবারের কাছে ভরসার নাম। তিনটি আধুনিক Device Method-এ, প্রশিক্ষিত MBBS ডাক্তারদের হাতে প্রতিটি খৎনা সম্পন্ন হয়।</p>
        </div>
        <ol class="relative border-l-2 border-mint pl-10">
          <li v-for="(m, i) in milestones" :key="i" v-reveal class="relative pb-12 last:pb-0">
            <span class="absolute -left-[51px] top-1 h-5 w-5 rounded-full border-4 border-white bg-teal shadow" />
            <p class="font-head text-[34px] font-extrabold leading-none text-teal">{{ m.year }}</p>
            <h3 class="mt-2 text-[22px]">{{ m.title }}</h3>
            <p class="mt-1 text-[16.5px]">{{ m.text }}</p>
          </li>
        </ol>
      </div>
    </section>

    <!-- mission & vision -->
    <section class="relative overflow-hidden bg-teal-night py-24 text-white lg:py-32">
      <div class="absolute inset-0 pattern-stars" />
      <div class="wrap relative grid gap-6 lg:grid-cols-2">
        <div v-reveal class="rounded-[36px] bg-white/[.05] p-8 ring-1 ring-white/10 sm:p-12">
          <AppIcon name="heart" :size="40" class="text-lime" />
          <h2 class="mt-6 text-[34px] text-white">Our Mission</h2>
          <p class="mt-4 text-[18px] leading-[1.9] text-white/80">প্রতিটি শিশু ও পরিবারের শারীরিক, মানসিক ও আত্মিক সুস্থতা নিশ্চিত করা। নিরাপদ, প্রমাণভিত্তিক, ইসলামী মূল্যবোধে পরিচালিত ও আন্তর্জাতিক মানের সেবার মাধ্যমে একটি সুস্থ ও সুখী সমাজ গড়া।</p>
        </div>
        <div v-reveal="{ delay: 0.15 }" class="rounded-[36px] bg-teal p-8 sm:p-12">
          <AppIcon name="sparkle" :size="40" class="text-lime" />
          <h2 class="mt-6 text-[34px] text-white">Our Vision</h2>
          <p class="mt-4 text-[18px] leading-[1.9] text-white/85">বাংলাদেশের প্রতিটি জেলায় সাকিনা হেলথ সেন্টার প্রতিষ্ঠা করা, এবং একদিন একটি পূর্ণাঙ্গ হাসপাতাল হয়ে ওঠা, যা পারিবারিক সুস্থতা ও সুস্থ জীবনের অনুপ্রেরণা হবে।</p>
        </div>
      </div>
    </section>

    <!-- numbers -->
    <section class="py-24">
      <div class="wrap grid gap-10 text-center sm:grid-cols-3">
        <div v-reveal><p class="font-head text-[64px] font-extrabold leading-none text-teal"><CountUp :to="stats.total" suffix="+" /></p><p class="mt-2">সফল খৎনা</p></div>
        <div v-reveal="{ delay: 0.1 }"><p class="font-head text-[64px] font-extrabold leading-none text-teal"><CountUp :to="stats.years" /></p><p class="mt-2">বছরের অভিজ্ঞতা</p></div>
        <div v-reveal="{ delay: 0.2 }"><p class="font-head text-[64px] font-extrabold leading-none text-teal"><CountUp :to="stats.branches" /></p><p class="mt-2">Branches in Dhaka</p></div>
      </div>
    </section>

    <HomeGifts />
    <CtaBand />
  </div>
</template>
