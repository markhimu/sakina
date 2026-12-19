<script setup lang="ts">
// Inner-page hero: breadcrumb, title and lead on the left, an arch-framed photo on the right.
withDefaults(defineProps<{
  title: string
  lead?: string
  image?: string
  imageAlt?: string
  crumbs?: { to?: string; label: string }[]
  position?: string
}>(), { position: 'center', crumbs: () => [] })
const t = useT()
</script>

<template>
  <section class="relative overflow-hidden border-b border-line bg-white">
    <div class="absolute inset-0 pattern-stars-teal" />
    <Ribbon variant="hero" class="pointer-events-none absolute inset-0 h-full w-full opacity-70" :delay="0.3" />
    <div class="wrap relative grid items-center gap-10 py-12 lg:py-16" :class="image ? 'lg:grid-cols-[1.2fr_.8fr]' : ''">
      <div>
        <nav class="flex flex-wrap items-center gap-2 text-[14px] text-slate" :aria-label="t('ব্রেডক্রাম্ব', 'Breadcrumb')">
          <NuxtLinkLocale to="/" class="hover:text-teal">{{ t('হোম', 'Home') }}</NuxtLinkLocale>
          <template v-for="(c, i) in crumbs" :key="i">
            <AppIcon name="chevron" :size="13" />
            <NuxtLinkLocale v-if="c.to && i < crumbs.length - 1" :to="c.to" class="hover:text-teal">{{ c.label }}</NuxtLinkLocale>
            <span v-else class="font-bold text-teal" aria-current="page">{{ c.label }}</span>
          </template>
        </nav>
        <h1 v-split="'now'" class="mt-5 max-w-3xl text-[34px] sm:text-[46px] lg:text-[54px]">{{ title }}</h1>
        <p v-if="lead" v-reveal="{ delay: 0.3 }" class="lead mt-5 max-w-2xl">{{ lead }}</p>
        <div v-if="$slots.default" v-reveal="{ delay: 0.45 }" class="mt-8"><slot /></div>
      </div>
      <div v-if="image" class="relative mx-auto w-full max-w-[380px]">
        <div v-reveal="'clip'" class="arch aspect-[4/5] shadow-[0_40px_80px_-40px_rgba(1,61,47,.55)]">
          <Pic v-parallax="10" :name="image" :alt="imageAlt ?? title" sizes="(min-width:1024px) 380px, 90vw" eager :position="position" />
        </div>
        <div class="spin-slow absolute -left-7 -top-5 h-24 w-24 rounded-full border-2 border-dashed border-green/50" />
      </div>
    </div>
  </section>
</template>
