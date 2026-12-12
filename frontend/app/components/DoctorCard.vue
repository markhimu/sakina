<script setup lang="ts">
import type { doctors } from '~/data/site'

defineProps<{ doctor: (typeof doctors)[number] }>()
</script>

<template>
  <NuxtLink :to="`/doctors/${doctor.slug}`" class="group block">
    <div class="arch relative aspect-[4/5] bg-teal">
      <Pic :name="doctor.image" :alt="doctor.name" sizes="(min-width:1024px) 400px, 90vw" position="center 20%" class="transition duration-[1.2s] ease-(--ease-out-soft) group-hover:scale-105" />
      <span class="absolute inset-x-5 bottom-5 flex translate-y-4 items-center justify-between rounded-2xl bg-white/95 px-5 py-3 opacity-0 backdrop-blur transition duration-500 group-hover:translate-y-0 group-hover:opacity-100">
        <span class="font-head font-semibold text-teal">View Profile</span>
        <AppIcon name="arrow" :size="18" class="text-teal" />
      </span>
    </div>
    <h3 class="mt-5 text-[24px] transition group-hover:text-teal">{{ doctor.name }}</h3>
    <p class="text-[16px] text-slate">{{ doctor.role }}</p>
  </NuxtLink>
</template>
