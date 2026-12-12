<script setup lang="ts">
import { doctors } from '~/data/site'
useHead({ title: () => 'Our Doctors' })
</script>

<template>
  <div>
    <PageHero
      crumb="Doctors"
      title="যাঁদের হাতে আপনার সন্তান"
      lead="আমাদের MBBS ডাক্তার ও Circumcision Expert-রা প্রতিদিন শুধু খৎনা নিয়েই কাজ করেন। ধৈর্য আর আন্তরিকতা দিয়ে প্রতিটি শিশুকে সামলান।"
    />
    <section class="py-24 lg:py-32">
      <div class="wrap">
        <div v-reveal class="grid gap-x-10 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
          <div v-for="d in doctors" :key="d.slug" data-stagger><DoctorCard :doctor="d" /></div>
          <div data-stagger class="arch flex aspect-[4/5] flex-col items-center justify-center bg-mint p-10 text-center">
            <AppIcon name="users" :size="44" class="text-teal" />
            <h3 class="mt-5 text-[24px]">Trained Support Team</h3>
            <p class="mt-2 text-[16px]">প্রতিটি শাখায় নার্স ও শিশুবান্ধব সহকারীরা বাবু ও অভিভাবকের পাশে থাকেন।</p>
          </div>
        </div>
      </div>
    </section>
    <CtaBand />
  </div>
</template>
