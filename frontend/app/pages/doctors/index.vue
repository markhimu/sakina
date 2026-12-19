<script setup lang="ts">
import { doctors } from '~/data/site'

const t = useT()
useHead({ title: () => t('ডাক্তার ও বিশেষজ্ঞ', 'Doctors & Experts') })
</script>

<template>
  <div>
    <PageHero
      :crumbs="[{ label: t('ডাক্তার ও বিশেষজ্ঞ', 'Doctors & Experts') }]"
      :title="t('যাঁদের হাতে আপনার সন্তান', 'The specialists caring for your child')"
      :lead="t('প্রতিটি শাখায় অভিজ্ঞ এমবিবিএস ডাক্তার ও খৎনা এক্সপার্ট। শুধু খৎনা নিয়েই প্রতিদিন কাজ করেন, তাই প্রতিটি শিশুকে সামলান ধৈর্য ও আন্তরিকতার সাথে।', 'Experienced MBBS doctors and circumcision experts at every branch. They do nothing but circumcision, and care for every child with patience and warmth.')"
    />
    <section class="section">
      <div class="wrap">
        <div v-reveal class="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          <div v-for="d in doctors" :key="d.slug" data-stagger><DoctorCard :doctor="d" /></div>
        </div>
        <div v-reveal class="mt-16 flex flex-col items-start gap-5 rounded-3xl border border-line p-7 sm:flex-row sm:items-center sm:justify-between">
          <div class="flex items-start gap-4">
            <span class="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-mint text-teal"><AppIcon name="users" :size="24" /></span>
            <div>
              <h2 class="text-[20px]">{{ t('প্রশিক্ষিত সহকারী টিম', 'A trained support team') }}</h2>
              <p class="mt-1 text-[15.5px]">{{ t('প্রতিটি শাখায় প্রশিক্ষিত নার্স ও শিশুবান্ধব সহকারীরা শিশু ও অভিভাবকের পাশে থাকেন।', 'Trained nurses and child-friendly assistants at every branch stay with you and your child.') }}</p>
            </div>
          </div>
          <NuxtLinkLocale to="/book" class="btn-teal shrink-0"><AppIcon name="calendar" :size="18" /> {{ t('অ্যাপয়েন্টমেন্ট নিন', 'Book Appointment') }}</NuxtLinkLocale>
        </div>
      </div>
    </section>
    <CtaBand />
  </div>
</template>
