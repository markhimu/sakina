<script setup lang="ts">
import { doctors } from '~/data/site'
</script>

<template>
  <section class="relative overflow-hidden bg-white py-24 lg:py-32">
    <Ribbon variant="corner" class="pointer-events-none absolute -left-10 top-0 h-80 w-80 -scale-x-100" />
    <div class="wrap relative grid items-end gap-14 lg:grid-cols-[.8fr_1.2fr]">
      <div class="lg:pb-16">
        <h2 v-split class="h-section">আমাদের MBBS ডাক্তার ও Circumcision Expert-গণ</h2>
        <p v-reveal class="lead mt-5 max-w-md">শুধু খৎনা নিয়েই প্রতিদিন কাজ করেন বলে তাঁদের হাত দ্রুত, নিশ্চিত আর কোমল।</p>
        <NuxtLink v-reveal to="/doctors" class="btn-line mt-8">Meet Our Doctors <AppIcon name="arrow" :size="18" /></NuxtLink>
      </div>
      <div v-reveal class="grid gap-8 sm:grid-cols-2">
        <div v-for="(d, i) in doctors" :key="d.slug" data-stagger :class="i === 1 ? 'sm:translate-y-16' : ''">
          <DoctorCard :doctor="d" />
        </div>
      </div>
    </div>
  </section>
</template>
