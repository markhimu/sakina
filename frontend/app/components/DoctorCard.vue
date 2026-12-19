<script setup lang="ts">
import type { Doctor } from '~/data/site'

defineProps<{ doctor: Doctor }>()
const t = useT()
</script>

<template>
  <NuxtLinkLocale :to="`/doctors/${doctor.slug}`" class="group block">
    <div class="arch relative aspect-[4/5] bg-teal">
      <Pic v-if="doctor.image" :name="doctor.image" :alt="t(doctor.name)" sizes="(min-width:1024px) 360px, 90vw" position="center 20%" class="transition duration-[1.2s] ease-(--ease-out-soft) group-hover:scale-105" />
      <div v-else class="flex h-full w-full items-center justify-center bg-teal pattern-stars">
        <img src="/images/logo-mark-white.png" alt="" width="202" height="200" class="h-20 w-auto opacity-80">
      </div>
      <span class="absolute inset-x-5 bottom-5 flex translate-y-3 items-center justify-between rounded-2xl bg-white/95 px-5 py-3 opacity-0 backdrop-blur transition duration-500 group-hover:translate-y-0 group-hover:opacity-100">
        <span class="font-head font-bold text-teal">{{ t('প্রোফাইল দেখুন', 'View profile') }}</span>
        <AppIcon name="arrow" :size="18" class="text-teal" />
      </span>
    </div>
    <h3 class="mt-5 text-[22px] transition group-hover:text-teal">{{ t(doctor.name) }}</h3>
    <p class="text-[15.5px] text-slate">{{ t(doctor.role) }}</p>
  </NuxtLinkLocale>
</template>
