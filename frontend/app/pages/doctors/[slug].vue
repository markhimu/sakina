<script setup lang="ts">
import { doctors, branches, site } from '~/data/site'

// Doctor profile: qualifications, current post, experience & skills, branch-wise availability, booking.
// Fields the clinic has not supplied yet show "being updated" instead of invented details (see CONFIRM in data/site.ts).
const t = useT()
const route = useRoute()
const found = computed(() => doctors.find((d) => d.slug === route.params.slug))
if (!found.value) throw createError({ statusCode: 404, statusMessage: 'Doctor not found', fatal: true })
const d = computed(() => found.value!)
const where = computed(() => branches.filter((b) => d.value.branches.includes(b.slug)))
const pending = computed(() => t('তথ্য হালনাগাদ করা হচ্ছে', 'Being updated'))
useHead({ title: () => t(d.value.name) })

const rows = computed(() => [
  { icon: 'award', k: t('শিক্ষাগত যোগ্যতা', 'Qualifications'), v: d.value.education ? t(d.value.education) : pending.value, muted: !d.value.education },
  { icon: 'building', k: t('বর্তমান কর্মস্থল ও পদবি', 'Current post'), v: `${t(d.value.role)}${d.value.workplace ? `, ${t(d.value.workplace)}` : `, ${t(site.name)}`}`, muted: false },
  { icon: 'clock', k: t('অভিজ্ঞতা', 'Experience'), v: d.value.experience ? t(d.value.experience) : pending.value, muted: !d.value.experience },
])
</script>

<template>
  <div>
    <section class="relative overflow-hidden border-b border-line">
      <div class="absolute inset-0 pattern-stars-teal" />
      <div class="wrap relative grid items-center gap-12 py-12 lg:grid-cols-[.75fr_1.25fr] lg:py-16">
        <div v-reveal="'clip'" class="arch mx-auto aspect-[4/5] w-full max-w-[380px] bg-teal shadow-[0_50px_90px_-40px_rgba(1,61,47,.55)]">
          <Pic v-if="d.image" :name="d.image" :alt="t(d.name)" sizes="380px" eager position="center 20%" />
          <div v-else class="flex h-full w-full items-center justify-center pattern-stars"><img src="/images/logo-stack-white.png" alt="" width="335" height="260" class="h-24 w-auto opacity-90"></div>
        </div>
        <div>
          <nav class="flex flex-wrap items-center gap-2 text-[14px] text-slate" :aria-label="t('ব্রেডক্রাম্ব', 'Breadcrumb')">
            <NuxtLinkLocale to="/" class="hover:text-teal">{{ t('হোম', 'Home') }}</NuxtLinkLocale>
            <AppIcon name="chevron" :size="13" />
            <NuxtLinkLocale to="/doctors" class="hover:text-teal">{{ t('ডাক্তার ও বিশেষজ্ঞ', 'Doctors & Experts') }}</NuxtLinkLocale>
          </nav>
          <h1 v-split="'now'" class="mt-5 text-[36px] sm:text-[50px]">{{ t(d.name) }}</h1>
          <p v-reveal class="mt-2 font-head text-[20px] font-bold text-teal">{{ t(d.role) }}</p>
          <p v-reveal class="lead mt-5 max-w-xl">{{ t(d.bio) }}</p>
          <div v-reveal class="mt-8 flex flex-wrap gap-3">
            <NuxtLinkLocale v-if="d.performs" v-magnetic :to="{ path: '/book', query: { doctor: d.slug } }" class="btn-teal"><AppIcon name="calendar" :size="18" /> {{ t('এই ডাক্তারের অ্যাপয়েন্টমেন্ট', 'Book with this doctor') }}</NuxtLinkLocale>
            <a :href="site.hotlineHref" class="btn-line"><AppIcon name="phone" :size="18" /> {{ useNum()(site.hotlineDisplay) }}</a>
          </div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="wrap grid gap-10 lg:grid-cols-[1.1fr_.9fr]">
        <div class="space-y-6">
          <div v-reveal class="divide-y divide-line rounded-3xl border border-line">
            <div v-for="r in rows" :key="r.k" class="flex gap-4 p-6">
              <span class="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-mint text-teal"><AppIcon :name="r.icon" :size="21" /></span>
              <div><p class="text-[14px] text-slate">{{ r.k }}</p><p class="mt-0.5 font-bold" :class="r.muted ? 'text-slate/70 italic' : 'text-ink'">{{ r.v }}</p></div>
            </div>
          </div>
          <div v-reveal class="rounded-3xl border border-line p-7">
            <h2 class="text-[22px]">{{ t('বিশেষ দক্ষতা', 'Areas of skill') }}</h2>
            <ul class="mt-4 flex flex-wrap gap-2.5">
              <li v-for="(s, i) in d.skills" :key="i" class="rounded-full bg-mint px-4 py-2 text-[14.5px] font-bold text-teal-deep">{{ t(s) }}</li>
            </ul>
          </div>
        </div>
        <div v-reveal class="rounded-3xl bg-teal p-7 text-white">
          <h2 class="text-[22px] text-white">{{ t('শাখাভিত্তিক উপস্থিতি ও সময়সূচি', 'Branches and schedule') }}</h2>
          <ul class="mt-5 divide-y divide-white/15">
            <li v-for="b in where" :key="b.slug" class="flex items-center justify-between gap-4 py-4">
              <span><span class="block font-bold">{{ t(b.name) }}</span><span class="text-[14px] text-white/75">{{ t(b.short) }}</span></span>
              <NuxtLinkLocale v-if="d.performs" :to="{ path: '/book', query: { doctor: d.slug, branch: b.slug } }" class="rounded-full bg-white px-4 py-2 text-[14px] font-bold text-teal transition hover:bg-mint">{{ t('বুক করুন', 'Book') }}</NuxtLinkLocale>
            </li>
          </ul>
          <p class="mt-4 text-[14px] text-white/80">{{ t('শাখাগুলো প্রতিদিন সকাল ১১টা – সন্ধ্যা ৭টা খোলা। ডাক্তারের নির্দিষ্ট দিনের সময়সূচি জানতে হটলাইনে কল করুন।', 'Branches open daily 11 am – 7 pm. Call the hotline for this doctor’s day-by-day schedule.') }}</p>
        </div>
      </div>
    </section>
    <CtaBand />
  </div>
</template>
