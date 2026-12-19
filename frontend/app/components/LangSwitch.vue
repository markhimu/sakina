<script setup lang="ts">
// বাংলা | English — links to the same page in the other language (/about <-> /en/about).
withDefaults(defineProps<{ light?: boolean }>(), { light: false })
const switchPath = useSwitchLocalePath()
const lang = useLang()
</script>

<template>
  <div class="relative inline-grid grid-cols-2 rounded-full p-1 text-[13px] font-bold" :class="light ? 'bg-white/15 text-white' : 'bg-mint text-teal'" role="group" aria-label="Language">
    <span
      class="absolute inset-y-1 left-1 w-[calc(50%-4px)] rounded-full shadow-sm transition-transform duration-500 ease-(--ease-out-soft)"
      :class="[light ? 'bg-white' : 'bg-teal', lang === 'en' ? 'translate-x-full' : '']"
    />
    <NuxtLink
      :to="switchPath('bn')" hreflang="bn" lang="bn"
      class="relative z-10 rounded-full px-3 py-1 text-center transition-colors duration-300"
      :class="lang === 'bn' ? (light ? 'text-teal' : 'text-white') : ''" :aria-current="lang === 'bn' ? 'true' : undefined"
    >
      বাংলা
    </NuxtLink>
    <NuxtLink
      :to="switchPath('en')" hreflang="en" lang="en"
      class="relative z-10 rounded-full px-3 py-1 text-center transition-colors duration-300"
      :class="lang === 'en' ? (light ? 'text-teal' : 'text-white') : ''" :aria-current="lang === 'en' ? 'true' : undefined"
    >
      English
    </NuxtLink>
  </div>
</template>
