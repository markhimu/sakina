<script setup lang="ts">
import { methods } from '~/data/site'
useHead({ title: () => 'Circumcision Methods' })
</script>

<template>
  <div>
    <PageHero
      crumb="Methods"
      title="তিনটি Modern Method, প্রতিটি বয়সের জন্য"
      lead="AlisKlamp, ZSR আর Anastomat Stapler। প্রতিটি আন্তর্জাতিকভাবে স্বীকৃত, প্রশিক্ষিত বিশেষজ্ঞদের তত্ত্বাবধানে।"
      image="father-baby"
    >
      <NuxtLink to="/free-consultation" class="btn-teal">Ask Which One Fits <AppIcon name="arrow" :size="18" /></NuxtLink>
    </PageHero>

    <section class="py-24 lg:py-32">
      <div class="wrap space-y-28">
        <article v-for="(m, i) in methods" :key="m.slug" class="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div class="relative" :class="i % 2 ? 'lg:order-2' : ''">
            <div v-reveal="'clip'" class="arch mx-auto aspect-[4/5] max-w-[440px]">
              <Pic v-parallax="12" :name="m.image" :alt="m.name" sizes="(min-width:1024px) 440px, 90vw" />
            </div>
            <div class="bob absolute bottom-10 rounded-3xl bg-white px-5 py-4 shadow-[0_24px_50px_-20px_rgba(1,61,47,.45)]" :class="i % 2 ? 'right-0 sm:right-6' : 'left-0 sm:left-6'">
              <p class="text-[13px] text-slate">Duration</p>
              <p class="font-head text-[22px] font-bold text-teal">{{ m.time }}</p>
            </div>
          </div>
          <div>
            <h2 v-split class="h-section">{{ m.name }}</h2>
            <p v-reveal class="lead mt-4">{{ m.short }}</p>
            <dl v-reveal class="mt-8 grid gap-4 sm:grid-cols-2">
              <div data-stagger class="rounded-3xl bg-mint p-5"><dt class="text-[14px] text-slate">Recovery</dt><dd class="mt-1 font-head text-[19px] font-bold text-ink">{{ m.recovery }}</dd></div>
              <div data-stagger class="rounded-3xl bg-mint p-5"><dt class="text-[14px] text-slate">Best For</dt><dd class="mt-1 font-head text-[19px] font-bold text-ink">{{ m.bestFor }}</dd></div>
            </dl>
            <ul class="mt-6 space-y-2.5">
              <li v-for="(p, k) in m.points" :key="k" class="flex items-center gap-3 text-[17px]">
                <span class="flex h-6 w-6 items-center justify-center rounded-full bg-teal text-white"><AppIcon name="check" :size="14" /></span>{{ p }}
              </li>
            </ul>
            <div class="mt-8 flex flex-wrap gap-3">
              <NuxtLink :to="`/services/${m.slug}`" class="btn-teal">View Details <AppIcon name="arrow" :size="18" /></NuxtLink>
              <NuxtLink :to="`/book?method=${m.slug}`" class="btn-line">Book This Method</NuxtLink>
            </div>
          </div>
        </article>
      </div>
    </section>

    <HomeAges class="bg-mint" />
    <CtaBand />
  </div>
</template>
