<script setup lang="ts">
import { stats, site } from '~/data/site'
import { meaning } from '~/data/about'

// Brand positioning + the 10,000+ milestone.
const t = useT()
const items = computed(() => [
  { to: stats.circumcisions, suffix: '+', label: t('সফল খৎনা', 'circumcisions'), sub: t('নবজাতক থেকে প্রাপ্তবয়স্ক', 'newborns to adults') },
  { to: stats.since, suffix: '', label: t('সাল থেকে', 'founded'), sub: t('শুধুমাত্র খৎনা নিয়ে', 'circumcision only'), plain: true },
  { to: stats.branches, suffix: '', label: t('শাখা, ঢাকায়', 'branches in Dhaka'), sub: t('প্রতিদিন ১১টা–৭টা', 'open daily 11–7') },
  { to: stats.videos, suffix: '+', label: t('অভিভাবকের ভিডিও', 'parents’ videos'), sub: t('নিজেদের অভিজ্ঞতা', 'in their own words') },
])
</script>

<template>
  <section class="section">
    <div class="wrap">
      <div class="grid gap-12 lg:grid-cols-[1.05fr_.95fr] lg:gap-20">
        <div>
          <h2 v-split class="h-section">{{ t('বাংলাদেশের প্রথম শুধুমাত্র খৎনা সেবা প্রতিষ্ঠান', 'Bangladesh’s first circumcision-only clinic') }}</h2>
          <p v-reveal class="lead mt-5">{{ t('সাকিনা শুধু খৎনা নিয়েই কাজ করে, প্রতিদিন। আধুনিক প্রযুক্তি, অভিজ্ঞ বিশেষজ্ঞ, শিশুবান্ধব পরিবেশ আর খৎনার পরের পরিচর্যা—সবকিছু সাজানো একটি লক্ষ্যে: আপনার সন্তানের নিরাপদ ও স্বস্তিদায়ক খৎনা।', 'Sakina does one thing, every day: circumcision. Modern technology, experienced specialists, a child-friendly space and careful aftercare all serve one goal, a safe and comfortable experience for your child.') }}</p>
          <div v-reveal class="mt-8 flex items-start gap-4 rounded-3xl border border-line p-6">
            <img src="/images/logo-mark-teal.png" alt="" width="202" height="200" class="h-12 w-auto shrink-0">
            <div>
              <h3 class="text-[19px]">{{ t(meaning.title) }}</h3>
              <p class="mt-1 text-[15.5px]">{{ t(meaning.text) }}</p>
            </div>
          </div>
          <p v-reveal class="mt-8 font-head text-[22px] font-bold text-teal">{{ t(site.slogan) }}</p>
        </div>
        <div v-reveal class="grid grid-cols-2 gap-4 self-center">
          <div v-for="(s, i) in items" :key="i" data-stagger class="rounded-3xl px-6 py-7" :class="i === 0 ? 'bg-teal text-white' : 'border border-line bg-white'">
            <p class="font-head text-[40px] font-bold leading-none sm:text-[50px]" :class="i === 0 ? 'text-white' : 'text-teal'">
              <span v-if="s.plain">{{ useNum()(String(s.to)) }}</span><CountUp v-else :to="s.to" :suffix="s.suffix" />
            </p>
            <p class="mt-3 font-head text-[17px] font-bold" :class="i === 0 ? 'text-white' : 'text-ink'">{{ s.label }}</p>
            <p class="text-[14px]" :class="i === 0 ? 'text-white/80' : 'text-slate'">{{ s.sub }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
