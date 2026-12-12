<script setup lang="ts">
import { gsap } from 'gsap'

// Counts from 0 to `to` when it scrolls into view. Digits follow the current language.
const props = withDefaults(defineProps<{ to: number; suffix?: string; duration?: number }>(), { suffix: '', duration: 2.2 })
const n = useNum()
const el = ref<HTMLElement>()
const value = ref(props.to)
let tween: gsap.core.Tween | undefined

onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const o = { v: 0 }
  value.value = 0
  tween = gsap.to(o, {
    v: props.to, duration: props.duration, ease: 'power3.out',
    onUpdate: () => { value.value = Math.round(o.v) },
    scrollTrigger: { trigger: el.value, start: 'top 92%', once: true },
  })
})
onBeforeUnmount(() => { tween?.scrollTrigger?.kill(); tween?.kill() })
</script>

<template>
  <span ref="el" class="tabular-nums">{{ n(value) }}{{ suffix }}</span>
</template>
