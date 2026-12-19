<script setup lang="ts">
// The client's main logo is the stacked version (cross-and-leaf mark above the SAKINA wordmark).
withDefaults(defineProps<{ light?: boolean; size?: 'sm' | 'md' | 'lg' }>(), { light: false, size: 'md' })
</script>

<template>
  <img
    :src="`/images/logo-stack-${light ? 'white' : 'teal'}.png`"
    alt="Sakina Health Center"
    width="335" height="260"
    class="w-auto transition-[height] duration-500"
    :class="size === 'sm' ? 'h-11' : size === 'lg' ? 'h-20' : 'h-14'"
  >
</template>
