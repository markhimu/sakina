<script setup lang="ts">
import type { L } from '~/composables/useLang'

defineProps<{ title: string; updated: string; sections: { h: L; p: L }[] }>()
const t = useT()
</script>

<template>
  <div>
    <PageHero :crumbs="[{ label: title }]" :title="title" :lead="updated" />
    <section class="py-16 lg:py-20">
      <div class="wrap max-w-3xl space-y-10">
        <div v-for="(s, i) in sections" :key="i" v-reveal>
          <h2 class="text-[24px]">{{ t(s.h) }}</h2>
          <p class="mt-3 text-[17px] leading-[1.9]">{{ t(s.p) }}</p>
        </div>
      </div>
    </section>
  </div>
</template>
