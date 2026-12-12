<script setup lang="ts">
import { gsap } from 'gsap'
defineProps<{ items: { q: string; a: string }[] }>()
const open = ref<number | null>(0)
const id = useId()

const onEnter = (el: Element, done: () => void) => {
  gsap.fromTo(el, { height: 0, opacity: 0 }, { height: 'auto', opacity: 1, duration: 0.6, ease: 'expo.out', onComplete: done })
}
const onLeave = (el: Element, done: () => void) => {
  gsap.to(el, { height: 0, opacity: 0, duration: 0.4, ease: 'power2.inOut', onComplete: done })
}
</script>

<template>
  <div class="divide-y divide-line border-y border-line">
    <div v-for="(f, i) in items" :key="i">
      <h3>
        <button
          type="button" class="group flex w-full items-center justify-between gap-6 py-5 text-left font-head text-[19px] font-semibold text-ink transition hover:text-teal sm:text-[21px]"
          :aria-expanded="open === i" :aria-controls="`${id}-${i}`" @click="open = open === i ? null : i"
        >
          {{ f.q }}
          <span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition duration-500" :class="open === i ? 'bg-teal text-white' : 'bg-mint text-teal group-hover:bg-teal/15'">
            <AppIcon name="plus" :size="20" class="transition-transform duration-500" :class="open === i ? 'rotate-45' : ''" />
          </span>
        </button>
      </h3>
      <Transition :css="false" @enter="onEnter" @leave="onLeave">
        <div v-if="open === i" :id="`${id}-${i}`" class="overflow-hidden">
          <p class="max-w-3xl pb-6 pr-14 text-[16.5px]">{{ f.a }}</p>
        </div>
      </Transition>
    </div>
  </div>
</template>
