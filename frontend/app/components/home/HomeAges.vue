<script setup lang="ts">
import { ageGuide } from '~/data/site'
</script>

<template>
  <section class="py-24 lg:py-32">
    <div class="wrap">
      <div class="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <h2 v-split class="h-section max-w-xl">খৎনার সঠিক বয়স কখন?</h2>
        <p v-reveal class="max-w-md text-[17px]">Sunnah আর Medical Science দুটোই মেনে, যেকোনো বয়সে নিরাপদে খৎনা সম্ভব। শুধু বালেগ হওয়ার আগে শেষ করা জরুরি।</p>
      </div>

      <div class="relative mt-14">
        <span v-grow class="absolute left-0 right-0 top-[86px] hidden h-[2px] bg-gradient-to-r from-teal via-green to-lime lg:block" />
        <ol v-reveal class="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <li v-for="(a, i) in ageGuide" :key="i" data-stagger class="group relative">
            <div class="relative mx-auto flex h-[172px] w-[172px] items-center justify-center lg:mx-0">
              <span class="absolute inset-0 rounded-full bg-mint transition duration-700 group-hover:scale-110" />
              <div class="relative h-[150px] w-[150px] overflow-hidden rounded-full border-4 border-white shadow-lg">
                <Pic :name="a.image" :position="a.position ?? 'center'" :alt="a.title" sizes="160px" class="transition duration-[1.2s] group-hover:scale-110" />
              </div>
              <span class="absolute -bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-teal px-4 py-1.5 font-head text-[17px] font-bold text-white shadow-lg lg:left-[86px]">{{ a.age }}</span>
            </div>
            <h3 class="mt-7 text-center text-[22px] lg:text-left">{{ a.title }}</h3>
            <p class="mt-1.5 text-center text-[16px] lg:text-left">{{ a.text }}</p>
          </li>
        </ol>
      </div>
    </div>
  </section>
</template>
