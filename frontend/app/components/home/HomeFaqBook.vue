<script setup lang="ts">
import { faqs } from '~/data/site'
</script>

<template>
  <section id="book" class="relative bg-white pb-24 lg:pb-32">
    <div class="wrap grid gap-14 lg:grid-cols-[1.1fr_.9fr] lg:gap-20">
      <div>
        <h2 v-split class="h-section">বাবুর খৎনা নিয়ে মনে হাজারো প্রশ্ন?</h2>
        <p v-reveal class="lead mt-4 max-w-lg">অভিভাবকরা সবচেয়ে বেশি যা জানতে চান।</p>
        <div v-reveal class="mt-10"><FaqList :items="faqs" /></div>
      </div>
      <div class="lg:sticky lg:top-32 lg:self-start">
        <div v-reveal="'scale'" class="relative overflow-hidden rounded-[36px] bg-white p-7 shadow-[0_50px_100px_-50px_rgba(1,61,47,.55)] ring-1 ring-line sm:p-9">
          <div class="absolute -right-16 -top-16 h-44 w-44 rounded-full bg-mint" />
          <div class="relative">
            <h3 class="text-[28px]">Quick Booking</h3>
            <p class="mt-1 text-[15.5px]">মাত্র 4টি তথ্য দিন, আমরা Call করে সময় Confirm করব।</p>
            <div class="mt-6"><BookingForm compact /></div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
