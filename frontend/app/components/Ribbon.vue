<script setup lang="ts">
// The flowing double ribbon from Sakina's brand guideline and ads, drawn as two strokes.
// `scrub` ties the drawing to scroll; otherwise it draws once when it enters the viewport.
withDefaults(defineProps<{ variant?: 'hero' | 'wave' | 'corner'; scrub?: boolean; delay?: number; light?: boolean }>(), {
  variant: 'wave', scrub: false, delay: 0, light: false,
})
const id = useId()
</script>

<template>
  <svg v-if="variant === 'hero'" viewBox="0 0 1440 720" fill="none" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs>
      <linearGradient :id="`rg-${id}`" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
        <stop offset="0" stop-color="#038161" />
        <stop offset=".55" stop-color="#57bb6f" />
        <stop offset="1" stop-color="#99ce8a" />
      </linearGradient>
    </defs>
    <g v-if="scrub" v-draw:scrub>
      <path d="M-40 560C220 420 360 690 640 560S1000 180 1200 250s260 120 300 60" :stroke="`url(#rg-${id})`" stroke-width="34" stroke-linecap="round" opacity=".14" />
      <path d="M-40 600C240 470 380 720 660 600S1020 230 1220 300s240 110 280 50" stroke="#57bb6f" stroke-width="2.5" stroke-linecap="round" opacity=".55" />
    </g>
    <g v-else v-draw="delay">
      <path d="M-40 560C220 420 360 690 640 560S1000 180 1200 250s260 120 300 60" :stroke="`url(#rg-${id})`" stroke-width="34" stroke-linecap="round" opacity=".14" />
      <path d="M-40 600C240 470 380 720 660 600S1020 230 1220 300s240 110 280 50" stroke="#57bb6f" stroke-width="2.5" stroke-linecap="round" opacity=".55" />
    </g>
  </svg>

  <svg v-else-if="variant === 'corner'" viewBox="0 0 300 300" fill="none" aria-hidden="true">
    <g v-draw="delay" :stroke="light ? '#99ce8a' : '#57bb6f'" stroke-linecap="round">
      <path d="M300 20C200 30 140 70 120 150S60 270-10 290" stroke-width="10" opacity=".35" />
      <path d="M300 50C215 60 165 95 148 165S95 280 30 300" stroke-width="2" opacity=".7" />
    </g>
  </svg>

  <svg v-else viewBox="0 0 1440 160" fill="none" preserveAspectRatio="none" aria-hidden="true">
    <g v-draw="delay" stroke-linecap="round">
      <path d="M0 110C240 30 480 150 720 90S1200 20 1440 70" :stroke="light ? '#99ce8a' : '#57bb6f'" stroke-width="2.5" opacity=".7" />
      <path d="M0 130C260 60 500 170 740 110S1210 50 1440 95" :stroke="light ? '#ffffff' : '#038161'" stroke-width="1.5" opacity=".3" />
    </g>
  </svg>
</template>
