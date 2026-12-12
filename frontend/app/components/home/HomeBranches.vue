<script setup lang="ts">
import { branches } from '~/data/site'

// Hovering a branch swaps the photo on the right, which slides in from below.
const active = ref(0)
</script>

<template>
  <section class="py-24 lg:py-32">
    <div class="wrap">
      <h2 v-split class="h-section max-w-2xl">ঢাকার তিন প্রান্তে, আপনার কাছেই</h2>
      <div class="mt-14 grid gap-10 lg:grid-cols-[1.2fr_.8fr]">
        <ul v-reveal class="border-t border-line">
          <li v-for="(b, i) in branches" :key="b.slug" data-stagger class="border-b border-line">
            <NuxtLink
              :to="`/branches#${b.slug}`" class="group flex items-center gap-4 py-7 pr-1 transition-[padding] duration-500 hover:pl-3 sm:gap-6"
              @mouseenter="active = i" @focus="active = i"
            >
              <span class="flex h-14 w-14 shrink-0 items-center justify-center rounded-full transition duration-500" :class="active === i ? 'bg-teal text-white' : 'bg-mint text-teal'">
                <AppIcon name="map" :size="24" />
              </span>
              <span class="flex-1">
                <span class="flex items-center gap-3">
                  <span class="font-head text-[26px] font-bold transition" :class="active === i ? 'text-teal' : 'text-ink'">{{ b.name }}</span>
                  <span v-if="b.isNew" class="rounded-full bg-lime/40 px-2.5 py-0.5 text-[12.5px] font-semibold text-teal-deep">New</span>
                </span>
                <span class="mt-1 block text-[15.5px]">{{ b.address }}</span>
              </span>
              <AppIcon name="arrow-up-right" :size="24" class="shrink-0 transition duration-500" :class="active === i ? 'rotate-45 text-teal' : 'text-slate'" />
            </NuxtLink>
          </li>
        </ul>
        <div class="relative hidden lg:block">
          <div class="arch sticky top-32 aspect-[4/5]">
            <TransitionGroup
              enter-active-class="transition duration-[900ms] ease-(--ease-out-soft)" enter-from-class="translate-y-full scale-110"
              leave-active-class="transition duration-[900ms] ease-(--ease-out-soft)" leave-to-class="-translate-y-1/3 opacity-0"
            >
              <div v-for="(b, i) in branches" v-show="active === i" :key="b.slug" class="absolute inset-0">
                <Pic :name="b.image" :alt="b.name" sizes="420px" :position="b.position ?? 'center'" />
              </div>
            </TransitionGroup>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
