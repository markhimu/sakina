<script setup lang="ts">
import { methods, faqs } from '~/data/site'
const n = useNum()
const route = useRoute()
const method = computed(() => methods.find((m) => m.slug === route.params.slug))
if (!method.value) throw createError({ statusCode: 404, statusMessage: 'Method not found', fatal: true })
const m = computed(() => method.value!)
const others = computed(() => methods.filter((x) => x.slug !== m.value.slug))
useHead({ title: () => m.value.name })
</script>

<template>
  <div>
    <PageHero :crumb="m.name" :title="m.name" :lead="m.short" :image="m.image">
      <div class="flex flex-wrap gap-3">
        <a href="#book-method" class="btn-teal"><AppIcon name="calendar" :size="18" /> Book Appointment</a>
        <NuxtLink to="/services" class="btn-line">All Methods</NuxtLink>
      </div>
    </PageHero>

    <!-- key facts -->
    <section class="border-b border-line">
      <div class="wrap grid divide-y divide-line sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        <div v-for="f in [{ i: 'clock', k: 'Duration', v: m.time }, { i: 'heart', k: 'Recovery', v: m.recovery }, { i: 'baby', k: 'Best For', v: m.bestFor }]" :key="f.i" v-reveal class="flex items-center gap-4 py-8 sm:px-8 sm:first:pl-0">
          <span class="flex h-14 w-14 items-center justify-center rounded-2xl bg-mint text-teal"><AppIcon :name="f.i" :size="26" /></span>
          <span><span class="block text-[14px] text-slate">{{ f.k }}</span><span class="font-head text-[21px] font-bold text-ink">{{ f.v }}</span></span>
        </div>
      </div>
    </section>

    <section class="py-24 lg:py-28">
      <div class="wrap grid gap-16 lg:grid-cols-[1.2fr_.8fr]">
        <div>
          <h2 v-split class="h-section">Method-টি কীভাবে কাজ করে</h2>
          <div v-reveal class="mt-6 space-y-5 text-[18px] leading-[1.9]">
            <p v-for="(b, i) in m.body" :key="i" data-stagger>{{ b }}</p>
          </div>
          <h3 class="mt-14 text-[28px]">Step by Step</h3>
          <ol v-reveal class="mt-6 grid gap-4 sm:grid-cols-2">
            <li v-for="(s, i) in m.steps" :key="i" data-stagger class="flex items-center gap-4 rounded-3xl border border-line p-5">
              <span class="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-teal font-head text-[18px] font-bold text-white">{{ n(i + 1) }}</span>
              <span class="font-head text-[18px] font-semibold text-ink">{{ s }}</span>
            </li>
          </ol>
        </div>
        <aside class="space-y-6 lg:sticky lg:top-32 lg:self-start">
          <div v-reveal class="rounded-[32px] bg-teal p-8 text-white pattern-stars">
            <h3 class="text-[24px] text-white">Why Parents Choose It</h3>
            <ul class="mt-5 space-y-3">
              <li v-for="(p, k) in m.points" :key="k" class="flex items-center gap-3"><AppIcon name="check" :size="18" class="text-lime" />{{ p }}</li>
            </ul>
          </div>
          <div v-reveal class="rounded-[32px] border border-line p-8">
            <h3 class="text-[22px]">Other Methods</h3>
            <NuxtLink v-for="o in others" :key="o.slug" :to="`/services/${o.slug}`" class="group mt-4 flex items-center gap-4">
              <span class="arch-sm h-16 w-13 shrink-0"><Pic :name="o.image" :alt="o.name" sizes="60px" /></span>
              <span class="flex-1 font-head text-[18px] font-semibold text-ink group-hover:text-teal">{{ o.name }}</span>
              <AppIcon name="arrow" :size="18" class="text-teal transition group-hover:translate-x-1" />
            </NuxtLink>
          </div>
        </aside>
      </div>
    </section>

    <section id="book-method" class="bg-mint py-24 lg:py-28">
      <div class="wrap grid gap-14 lg:grid-cols-2">
        <div>
          <h2 v-split class="h-section">FAQ</h2>
          <div v-reveal class="mt-8"><FaqList :items="faqs.slice(0, 4)" /></div>
        </div>
        <div v-reveal="'scale'" class="rounded-[36px] bg-white p-7 shadow-[0_40px_80px_-50px_rgba(1,61,47,.5)] sm:p-9">
          <h3 class="text-[28px]">এই Method-এ Appointment</h3>
          <div class="mt-6"><BookingForm compact :method="m.slug" /></div>
        </div>
      </div>
    </section>
  </div>
</template>
