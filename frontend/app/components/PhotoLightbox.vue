<script setup lang="ts">
import { gsap } from 'gsap'

// Full-screen photo viewer: arrow keys / swipe to move, Esc to close.
const props = defineProps<{ photos: string[]; alt: string }>()
const index = defineModel<number | null>({ default: null })
const t = useT()
const stage = ref<HTMLElement>()

const close = () => { index.value = null }
const go = (d: number) => {
  if (index.value === null) return
  index.value = (index.value + d + props.photos.length) % props.photos.length
}
const onKey = (e: KeyboardEvent) => {
  if (index.value === null) return
  if (e.key === 'Escape') close()
  if (e.key === 'ArrowRight') go(1)
  if (e.key === 'ArrowLeft') go(-1)
}
let x0 = 0
const touchStart = (e: TouchEvent) => { x0 = e.touches[0]!.clientX }
const touchEnd = (e: TouchEvent) => { const dx = e.changedTouches[0]!.clientX - x0; if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1) }

watch(index, async (v, old) => {
  document.documentElement.style.overflow = v === null ? '' : 'hidden'
  if (v !== null && stage.value) {
    await nextTick()
    gsap.fromTo(stage.value.querySelector('img'), { opacity: 0, scale: 0.96, x: old === null ? 0 : (v > (old ?? 0) ? 40 : -40) }, { opacity: 1, scale: 1, x: 0, duration: 0.5, ease: 'expo.out' })
  }
})
onMounted(() => window.addEventListener('keydown', onKey))
onBeforeUnmount(() => { window.removeEventListener('keydown', onKey); document.documentElement.style.overflow = '' })
</script>

<template>
  <Teleport to="body">
    <Transition enter-active-class="transition duration-300" enter-from-class="opacity-0" leave-active-class="transition duration-200" leave-to-class="opacity-0">
      <div v-if="index !== null" class="fixed inset-0 z-[95] flex items-center justify-center bg-ink/90 backdrop-blur-sm" role="dialog" aria-modal="true" :aria-label="alt" @click.self="close" @touchstart.passive="touchStart" @touchend="touchEnd">
        <div ref="stage" class="relative max-h-[86vh] max-w-[92vw]">
          <Pic :name="photos[index]!" :alt="`${alt} ${index + 1}`" sizes="92vw" class="!h-auto max-h-[86vh] !w-auto max-w-[92vw] rounded-2xl !object-contain" eager />
        </div>
        <p class="absolute bottom-6 left-1/2 -translate-x-1/2 rounded-full bg-white/10 px-4 py-1.5 text-[14px] font-bold text-white">{{ useNum()(index + 1) }} / {{ useNum()(photos.length) }}</p>
        <button type="button" class="absolute right-5 top-5 flex h-12 w-12 items-center justify-center rounded-full bg-white text-ink" :aria-label="t('বন্ধ করুন', 'Close')" @click="close"><AppIcon name="close" :size="22" /></button>
        <button type="button" class="absolute left-4 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-ink max-sm:hidden" :aria-label="t('আগের ছবি', 'Previous photo')" @click="go(-1)"><AppIcon name="arrow" :size="20" class="rotate-180" /></button>
        <button type="button" class="absolute right-4 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-ink max-sm:hidden" :aria-label="t('পরের ছবি', 'Next photo')" @click="go(1)"><AppIcon name="arrow" :size="20" /></button>
      </div>
    </Transition>
  </Teleport>
</template>
