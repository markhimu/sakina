<script setup lang="ts">
import { doctors, branches, methods } from '~/data/site'
const route = useRoute()
const doc = computed(() => doctors.find((d) => d.slug === route.params.slug))
if (!doc.value) throw createError({ statusCode: 404, statusMessage: 'Doctor not found', fatal: true })
const d = computed(() => doc.value!)
const where = computed(() => branches.filter((b) => d.value.branches.includes(b.slug)))
useHead({ title: () => d.value.name })
</script>

<template>
  <div>
    <section class="relative overflow-hidden bg-mint pattern-stars-teal">
      <Ribbon variant="hero" class="pointer-events-none absolute inset-0 h-full w-full" />
      <div class="wrap relative grid items-center gap-12 py-16 lg:grid-cols-[.8fr_1.2fr] lg:py-24">
        <div v-reveal="'clip'" class="arch mx-auto aspect-[4/5] w-full max-w-[420px] bg-teal shadow-[0_50px_90px_-40px_rgba(1,61,47,.6)]">
          <Pic :name="d.image" :alt="d.name" sizes="420px" eager position="center 20%" />
        </div>
        <div>
          <nav class="flex items-center gap-2 text-[14px] text-slate" aria-label="Breadcrumb">
            <NuxtLink to="/" class="hover:text-teal">Home</NuxtLink>
            <AppIcon name="chevron" :size="14" />
            <NuxtLink to="/doctors" class="hover:text-teal">Doctors</NuxtLink>
          </nav>
          <h1 v-split="'now'" class="mt-5 text-[40px] sm:text-[56px]">{{ d.name }}</h1>
          <p v-reveal class="mt-2 font-head text-[22px] font-semibold text-teal">{{ d.role }}</p>
          <p v-reveal class="lead mt-6 max-w-xl">{{ d.bio }}</p>
          <div v-reveal class="mt-8 grid gap-4 sm:grid-cols-2">
            <div class="rounded-3xl bg-white p-5">
              <p class="text-[14px] text-slate">Methods</p>
              <p class="mt-1 font-head text-[17px] font-semibold leading-snug text-ink">{{ methods.map((m) => m.name).join(', ') }}</p>
            </div>
            <div class="rounded-3xl bg-white p-5">
              <p class="text-[14px] text-slate">Branches</p>
              <p class="mt-1 font-head text-[17px] font-semibold leading-snug text-ink">{{ where.map((b) => b.name).join(', ') }}</p>
            </div>
          </div>
          <div v-reveal class="mt-8 flex flex-wrap gap-3">
            <NuxtLink v-magnetic to="/book" class="btn-teal"><AppIcon name="calendar" :size="18" /> Book Appointment</NuxtLink>
            <NuxtLink to="/doctors" class="btn-line">All Doctors</NuxtLink>
          </div>
        </div>
      </div>
    </section>
    <HomeJourney />
    <CtaBand />
  </div>
</template>
