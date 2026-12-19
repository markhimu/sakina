<script setup lang="ts">
import { doctors } from '~/data/site'

const t = useT()
</script>

<template>
  <section class="section">
    <div class="wrap">
      <div class="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div class="max-w-2xl">
          <h2 v-split class="h-section">{{ t('যাঁদের হাতে আপনার সন্তান', 'The specialists caring for your child') }}</h2>
          <p v-reveal class="lead mt-4">{{ t('প্রতিটি শাখায় অভিজ্ঞ এমবিবিএস ডাক্তার ও খৎনা এক্সপার্ট। শুধু খৎনা নিয়েই প্রতিদিন কাজ করেন বলে তাঁদের হাত দ্রুত, নিশ্চিত ও কোমল।', 'Experienced MBBS doctors and circumcision experts at every branch. Because they do nothing but circumcision, their hands are quick, sure and gentle.') }}</p>
        </div>
        <NuxtLinkLocale v-reveal to="/doctors" class="btn-line shrink-0">{{ t('সব বিশেষজ্ঞ', 'All specialists') }} <AppIcon name="arrow" :size="18" /></NuxtLinkLocale>
      </div>
      <div v-reveal class="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        <div v-for="d in doctors" :key="d.slug" data-stagger><DoctorCard :doctor="d" /></div>
      </div>
    </div>
  </section>
</template>
