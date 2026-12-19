<script setup lang="ts">
import { worries } from '~/data/about'

// Parents' worries, answered plainly. A click flips each card from the worry to the answer.
const t = useT()
const flipped = ref<number | null>(null)
</script>

<template>
  <section class="section border-y border-line bg-mint/60">
    <div class="wrap">
      <div class="mx-auto max-w-2xl text-center">
        <h2 v-split class="h-section">{{ t('অভিভাবকের দুশ্চিন্তা, সাকিনার উত্তর', 'Parents’ worries, answered') }}</h2>
        <p v-reveal class="lead mt-4">{{ t('খৎনার আগে প্রায় সব অভিভাবকের মনে একই প্রশ্নগুলো ঘোরে। সহজ ভাষায় উত্তর।', 'Almost every parent asks the same questions beforehand. Here are the answers.') }}</p>
      </div>
      <div v-reveal class="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <button
          v-for="(w, i) in worries" :key="i" data-stagger type="button"
          class="group relative min-h-[200px] rounded-3xl border bg-white p-7 text-left transition duration-500"
          :class="flipped === i ? 'border-teal shadow-[0_30px_60px_-36px_rgba(3,129,97,.6)]' : 'border-line hover:border-teal/40'"
          :aria-expanded="flipped === i" @mouseenter="flipped = i" @focus="flipped = i" @click="flipped = flipped === i ? null : i"
        >
          <span class="flex h-12 w-12 items-center justify-center rounded-2xl transition duration-500" :class="flipped === i ? 'bg-teal text-white' : 'bg-mint text-teal'"><AppIcon :name="w.icon" :size="24" /></span>
          <span class="mt-5 block font-head text-[20px] font-bold text-ink">{{ t(w.q) }}</span>
          <span class="mt-2 block text-[15.5px] leading-relaxed transition duration-500" :class="flipped === i ? 'text-body' : 'text-slate'">{{ t(w.a) }}</span>
        </button>
      </div>
      <div class="mt-10 text-center"><NuxtLinkLocale to="/faq" class="link-arrow">{{ t('আরও প্রশ্ন ও উত্তর', 'More questions and answers') }} <AppIcon name="arrow" :size="17" /></NuxtLinkLocale></div>
    </div>
  </section>
</template>
