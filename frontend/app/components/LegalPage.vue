<script setup lang="ts">
defineProps<{ title: string; updated: string; sections: { h: string; p: string }[] }>()
</script>

<template>
  <div>
    <PageHero :crumb="title" :title="title" :lead="updated" />
    <section class="py-20 lg:py-24">
      <div class="wrap max-w-3xl space-y-10">
        <div v-for="(s, i) in sections" :key="i" v-reveal>
          <h2 class="text-[26px]">{{ s.h }}</h2>
          <p class="mt-3 text-[17.5px] leading-[1.9]">{{ s.p }}</p>
        </div>
      </div>
    </section>
  </div>
</template>
