<script setup lang="ts">
import type { reviews } from '~/data/site'

defineProps<{ review: (typeof reviews)[number] }>()
</script>

<template>
  <figure class="relative flex h-full flex-col rounded-[28px] bg-white p-7 shadow-[0_30px_60px_-40px_rgba(1,61,47,.45)] ring-1 ring-line/70">
    <!-- SAMPLE: design-only reviews, replace with real ones before launch (see data/site.ts) -->
    <span class="absolute right-5 top-5 rounded-full border border-dashed border-slate/40 px-2 py-0.5 text-[11px] text-slate">Sample</span>
    <AppIcon name="quote" :size="40" class="text-lime" />
    <div class="mt-3 flex gap-0.5 text-sun">
      <AppIcon v-for="s in 5" :key="s" name="star" :size="17" />
    </div>
    <blockquote class="mt-4 flex-1 text-[17px] leading-[1.8] text-ink">{{ review.text }}</blockquote>
    <figcaption class="mt-6 flex items-center gap-3 border-t border-line pt-5">
      <span class="flex h-11 w-11 items-center justify-center rounded-full bg-teal font-head text-[18px] font-bold text-white">{{ review.name.charAt(0) }}</span>
      <span class="leading-tight">
        <strong class="block font-head text-[17px] text-ink">{{ review.name }}</strong>
        <span class="text-[14px] text-slate">{{ review.child }}, {{ review.place }}</span>
      </span>
    </figcaption>
  </figure>
</template>
