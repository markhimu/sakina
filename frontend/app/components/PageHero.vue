<script setup lang="ts">
// Inner-page hero: title and lead on the left, an arch-framed photo on the right, the ribbon behind.
withDefaults(defineProps<{
  title: string
  lead?: string
  image?: string
  imageAlt?: string
  crumb: string
  position?: string
}>(), { position: 'center' })
</script>

<template>
  <section class="relative overflow-hidden bg-mint pattern-stars-teal">
    <Ribbon variant="hero" class="pointer-events-none absolute inset-0 h-full w-full" :delay="0.3" />
    <div class="wrap relative grid items-center gap-10 py-14 lg:grid-cols-[1.15fr_.85fr] lg:py-20" :class="image ? '' : 'lg:grid-cols-1'">
      <div>
        <nav class="flex items-center gap-2 text-[14px] text-slate" aria-label="Breadcrumb">
          <NuxtLink to="/" class="hover:text-teal">Home</NuxtLink>
          <AppIcon name="chevron" :size="14" />
          <span class="text-teal" aria-current="page">{{ crumb }}</span>
        </nav>
        <h1 v-split="'now'" class="mt-5 max-w-3xl text-[38px] sm:text-[52px] lg:text-[60px]">{{ title }}</h1>
        <p v-if="lead" v-reveal="{ delay: 0.35 }" class="lead mt-5 max-w-2xl">{{ lead }}</p>
        <div v-if="$slots.default" v-reveal="{ delay: 0.5 }" class="mt-8"><slot /></div>
      </div>
      <div v-if="image" class="relative mx-auto w-full max-w-[400px]">
        <div v-reveal="'clip'" class="arch aspect-[4/5] shadow-[0_40px_80px_-40px_rgba(1,61,47,.6)]">
          <Pic v-parallax="10" :name="image" :alt="imageAlt ?? title" sizes="(min-width:1024px) 400px, 90vw" eager :position="position" />
        </div>
        <div class="spin-slow absolute -left-8 -top-6 h-28 w-28 rounded-full border-2 border-dashed border-green/40" />
        <Ribbon variant="corner" class="absolute -bottom-10 -right-10 h-40 w-40" :delay="0.6" />
      </div>
    </div>
  </section>
</template>
