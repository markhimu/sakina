<script setup lang="ts">
// The client's own logo, cut into its cross-and-leaf mark and the SAKINA wordmark so it can sit in one row.
withDefaults(defineProps<{ light?: boolean; compact?: boolean }>(), { light: false, compact: false })
</script>

<template>
  <span class="inline-flex items-center gap-2.5" aria-label="Sakina Health Center">
    <img
      :src="`/images/logo-mark-${light ? 'white' : 'teal'}.png`" alt="" width="202" height="200"
      :class="compact ? 'h-9 w-auto' : 'h-11 w-auto sm:h-12'"
    >
    <img
      :src="`/images/logo-word-${light ? 'white' : 'teal'}.png`" alt="Sakina Health Center" width="451" height="140"
      :class="compact ? 'h-8 w-auto' : 'h-10 w-auto sm:h-11'"
    >
  </span>
</template>
