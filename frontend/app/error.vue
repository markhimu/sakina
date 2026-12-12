<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{ error: NuxtError }>()
const n = useNum()
const is404 = computed(() => props.error?.statusCode === 404)
useHead({ title: () => (is404.value ? 'Page Not Found' : 'কিছু একটা ভুল হয়েছে') })
</script>

<template>
  <div>
    <SiteHeader />
    <main class="relative flex min-h-svh items-center overflow-hidden bg-mint pt-[124px] pattern-stars-teal">
      <Ribbon variant="hero" class="pointer-events-none absolute inset-0 h-full w-full" />
      <div class="wrap relative grid items-center gap-12 py-20 lg:grid-cols-2">
        <div>
          <p class="font-head text-[120px] font-extrabold leading-none text-teal/20 sm:text-[160px]">{{ n(error?.statusCode ?? 404) }}</p>
          <h1 class="-mt-4 text-[38px] sm:text-[52px]">{{ is404 ? 'এই পাতাটি খুঁজে পাওয়া যায়নি' : 'কিছু একটা ভুল হয়েছে' }}</h1>
          <p class="lead mt-4 max-w-md">লিংকটি পুরনো হতে পারে বা ঠিকানায় ভুল থাকতে পারে। হোম পেজ থেকে আবার শুরু করুন, অথবা আমাদের কল করুন।</p>
          <div class="mt-8 flex flex-wrap gap-3">
            <button type="button" class="btn-teal" @click="clearError({ redirect: '/' })">Go to Home</button>
            <button type="button" class="btn-line" @click="clearError({ redirect: '/book' })">Book Appointment</button>
          </div>
        </div>
        <div class="relative mx-auto w-full max-w-[380px]">
          <div class="arch aspect-[4/5] shadow-2xl"><Pic name="toddler-smile" alt="হাসিখুশি শিশু" sizes="380px" eager /></div>
          <div class="spin-slow absolute -left-10 -top-8 h-32 w-32 rounded-full border-2 border-dashed border-green/40" />
        </div>
      </div>
    </main>
    <SiteFooter />
  </div>
</template>
