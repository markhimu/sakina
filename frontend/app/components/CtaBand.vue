<script setup lang="ts">
// Closing call-to-action used on most inner pages: photo in an arch, booking + free advice.
</script>

<template>
  <section class="py-20 lg:py-28">
    <div class="wrap">
      <div class="relative overflow-hidden rounded-[40px] bg-teal pattern-stars px-6 py-14 text-white sm:px-12 lg:px-16">
        <Ribbon variant="hero" class="pointer-events-none absolute inset-0 h-full w-full opacity-60" />
        <div class="relative grid items-center gap-10 lg:grid-cols-[1.3fr_.7fr]">
          <div>
            <h2 v-split class="h-section text-white">সুন্নাতে খৎনা হোক নিশ্চিন্তে, হাসিমুখে।</h2>
            <p class="mt-4 max-w-xl text-[18px] text-white/80">বয়স, ওজন ও পছন্দের Branch জানান। আমাদের টিম Call করে সময় ঠিক করে দেবে।</p>
            <div class="mt-8 flex flex-wrap gap-3">
              <NuxtLink v-magnetic to="/book" class="btn-white"><AppIcon name="calendar" :size="19" /> Book Appointment</NuxtLink>
              <NuxtLink to="/free-consultation" class="btn-line-light">Free Consultation</NuxtLink>
            </div>
          </div>
          <div class="relative mx-auto hidden w-64 lg:block">
            <div v-reveal="'clip'" class="arch aspect-[4/5] ring-8 ring-white/10">
              <Pic name="baby-curious" alt="কৌতূহলী চোখে তাকিয়ে থাকা শিশু" sizes="260px" />
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
