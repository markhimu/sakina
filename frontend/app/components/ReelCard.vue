<script setup lang="ts">
import { videoCategories, type reels } from '~/data/site'

const props = defineProps<{ reel: (typeof reels)[number]; showCat?: boolean }>()
const t = useT()
const cat = computed(() => videoCategories.find((c) => c.key === props.reel.cat))
</script>

<template>
  <a
    v-tilt="6" :href="reel.url" target="_blank" rel="noopener"
    class="group relative block aspect-[9/16] overflow-hidden rounded-3xl bg-teal-night shadow-[0_30px_60px_-30px_rgba(1,61,47,.6)]"
    :aria-label="`${t(reel.title)}: ${t('ভিডিও দেখুন', 'watch video')}`"
  >
    <Pic :name="reel.image" :alt="t(reel.title)" sizes="(min-width:1024px) 280px, 60vw" class="transition duration-[1.2s] ease-(--ease-out-soft) group-hover:scale-110" />
    <span v-if="showCat && cat" class="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-[12.5px] font-bold text-teal">{{ t(cat.label) }}</span>
    <span class="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-teal shadow-xl backdrop-blur transition duration-500 group-hover:scale-110 group-hover:bg-teal group-hover:text-white">
      <AppIcon name="play" :size="26" class="ml-1" />
    </span>
  </a>
</template>
