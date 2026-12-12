<script setup lang="ts">
import { stats } from '~/data/site'

// Key numbers from the clinic's About page. Each figure gets its own wide column so nothing can overlap.
const n = useNum()
const total = stats.split.reduce((a, s) => a + s.n, 0)
const items = [
  { to: stats.total, suffix: '+', label: 'সফল খৎনা', sub: '2020 সাল থেকে' },
  { to: stats.years, suffix: '', label: 'বছরের অভিজ্ঞতা', sub: 'শুধুই খৎনা নিয়ে' },
  { to: stats.branches, suffix: '', label: 'Branches in Dhaka', sub: 'মিরপুর, শনির আখড়া ও বনশ্রী' },
]
</script>

<template>
  <section class="relative overflow-hidden py-20 lg:py-28">
    <div class="wrap">
      <div v-reveal class="grid gap-5 sm:grid-cols-3">
        <div v-for="s in items" :key="s.label" data-stagger class="rounded-[32px] bg-mint px-7 py-8 sm:px-8">
          <p class="font-head text-[48px] font-extrabold leading-none text-teal lg:text-[60px]"><CountUp :to="s.to" :suffix="s.suffix" /></p>
          <p class="mt-4 font-head text-[20px] font-bold text-ink">{{ s.label }}</p>
          <p class="mt-1 text-[15px] text-slate">{{ s.sub }}</p>
        </div>
      </div>

      <div v-reveal class="mt-12 grid items-center gap-8 lg:grid-cols-[.6fr_1.4fr]">
        <div>
          <h2 class="font-head text-[26px] font-bold">কোন বয়সে কতজন</h2>
          <p class="mt-1 text-[15.5px] text-slate">7,000+ খৎনার বয়সভিত্তিক হিসাব</p>
        </div>
        <div>
          <div class="flex h-5 overflow-hidden rounded-full bg-mint">
            <span v-for="(s, i) in stats.split" :key="i" v-grow="i * 0.25" :class="s.color" class="h-full" :style="{ width: `${(s.n / total) * 100}%` }" />
          </div>
          <ul class="mt-5 grid gap-4 sm:grid-cols-3">
            <li v-for="(s, i) in stats.split" :key="i" class="flex items-start gap-3">
              <span class="mt-2 h-3 w-3 shrink-0 rounded-full" :class="s.color" />
              <span class="leading-snug">
                <strong class="block font-head text-[22px] text-ink">{{ n(s.n) }}{{ i === 2 ? '+' : '' }}</strong>
                <span class="text-[15px]">{{ s.label }}</span>
              </span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>
