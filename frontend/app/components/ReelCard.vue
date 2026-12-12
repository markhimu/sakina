<script setup lang="ts">
defineProps<{ reel: { image: string; url: string; title: string } }>()
</script>

<template>
  <a
    v-tilt="6" :href="reel.url" target="_blank" rel="noopener"
    class="group relative block aspect-[9/16] overflow-hidden rounded-[28px] bg-teal-night shadow-[0_30px_60px_-30px_rgba(1,61,47,.7)]"
    :aria-label="`${reel.title}: Watch video`"
  >
    <Pic :name="reel.image" :alt="reel.title" sizes="(min-width:1024px) 280px, 60vw" class="transition duration-[1.2s] ease-(--ease-out-soft) group-hover:scale-110" />
    <span class="absolute inset-0 bg-gradient-to-t from-teal-night/70 via-transparent to-transparent opacity-0 transition duration-500 group-hover:opacity-100" />
    <span class="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-teal shadow-xl backdrop-blur transition duration-500 group-hover:scale-110 group-hover:bg-green group-hover:text-white">
      <AppIcon name="play" :size="26" class="ml-1" />
    </span>
  </a>
</template>
