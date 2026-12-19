<script setup lang="ts">
import { branches, doctors, site } from '~/data/site'

const t = useT()
const n = useNum()
const route = useRoute()
const found = computed(() => branches.find((b) => b.slug === route.params.slug))
if (!found.value) throw createError({ statusCode: 404, statusMessage: 'Branch not found', fatal: true })
const b = computed(() => found.value!)
const team = computed(() => doctors.filter((d) => d.branches.includes(b.value.slug)))
const others = computed(() => branches.filter((x) => x.slug !== b.value.slug))
const lightbox = ref<number | null>(null)
const showMap = ref(false)
const mapSrc = computed(() => `https://www.google.com/maps?q=${encodeURIComponent(b.value.mapQuery)}&output=embed`)
useHead({ title: () => t(b.value.name) })

useHead(() => ({
  script: [{
    type: 'application/ld+json',
    innerHTML: JSON.stringify({
      '@context': 'https://schema.org', '@type': 'MedicalClinic',
      name: `Sakina Health Center, ${b.value.name.en}`,
      address: { '@type': 'PostalAddress', streetAddress: b.value.address.en, addressLocality: 'Dhaka', addressCountry: 'BD' },
      telephone: '+8809639939390', openingHours: 'Mo-Su 11:00-19:00', hasMap: b.value.mapUrl,
      image: b.value.photos.map((p) => `https://sakinahealthcenter.com/images/${p}.webp`),
    }),
  }],
}))
</script>

<template>
  <div>
    <section class="border-b border-line">
      <div class="wrap pt-10">
        <nav class="flex flex-wrap items-center gap-2 text-[14px] text-slate" :aria-label="t('ব্রেডক্রাম্ব', 'Breadcrumb')">
          <NuxtLinkLocale to="/" class="hover:text-teal">{{ t('হোম', 'Home') }}</NuxtLinkLocale>
          <AppIcon name="chevron" :size="13" />
          <NuxtLinkLocale to="/branches" class="hover:text-teal">{{ t('আমাদের শাখা', 'Our Branches') }}</NuxtLinkLocale>
          <AppIcon name="chevron" :size="13" />
          <span class="font-bold text-teal" aria-current="page">{{ t(b.name) }}</span>
        </nav>
        <div class="mt-5 flex flex-wrap items-end justify-between gap-5">
          <div>
            <h1 v-split="'now'" class="text-[36px] sm:text-[50px]">{{ t(b.name) }}</h1>
            <p v-reveal class="mt-2 text-[17px] text-slate">{{ t(b.short) }}</p>
          </div>
          <div v-reveal class="flex flex-wrap gap-3">
            <a href="#book-branch" class="btn-teal"><AppIcon name="calendar" :size="18" /> {{ t('এই শাখায় অ্যাপয়েন্টমেন্ট', 'Book at this branch') }}</a>
            <a :href="b.mapUrl" target="_blank" rel="noopener" class="btn-line"><AppIcon name="directions" :size="17" /> {{ t('রাস্তা দেখুন', 'Directions') }}</a>
          </div>
        </div>
      </div>
      <!-- photo mosaic -->
      <div class="wrap py-8">
        <div class="grid h-[340px] grid-cols-4 grid-rows-2 gap-3 sm:h-[460px]">
          <button v-for="(p, i) in b.photos.slice(0, 5)" :key="p" v-reveal="'clip'" type="button" class="group relative overflow-hidden rounded-2xl" :class="i === 0 ? 'col-span-4 row-span-2 sm:col-span-2' : 'hidden sm:block'" :aria-label="`${t('ছবি দেখুন', 'View photo')} ${n(i + 1)}`" @click="lightbox = i">
            <Pic :name="p" :alt="`${t(b.name)} ${n(i + 1)}`" :sizes="i === 0 ? '(min-width:640px) 620px, 92vw' : '300px'" :eager="i === 0" class="transition duration-[1.2s] group-hover:scale-105" />
            <span v-if="i === 4 && b.photos.length > 5" class="absolute inset-0 flex items-center justify-center bg-ink/55 font-head text-[20px] font-bold text-white">+{{ n(b.photos.length - 5) }}</span>
          </button>
        </div>
        <button type="button" class="link-arrow mt-4 sm:hidden" @click="lightbox = 0"><AppIcon name="image" :size="17" /> {{ t('সব ছবি দেখুন', 'See all photos') }} ({{ n(b.photos.length) }})</button>
      </div>
    </section>

    <section class="section">
      <div class="wrap grid gap-12 lg:grid-cols-[1.1fr_.9fr]">
        <div class="space-y-10">
          <div v-reveal>
            <h2 class="text-[28px]">{{ t('ঠিকানা ও যেভাবে আসবেন', 'Address and how to find us') }}</h2>
            <p class="mt-4 flex gap-3 text-[17px] font-bold text-ink"><AppIcon name="map" :size="22" class="mt-0.5 shrink-0 text-teal" />{{ t(b.address) }}</p>
            <ol class="mt-6 space-y-3">
              <li v-for="(l, i) in b.landmarks" :key="i" class="flex gap-4 rounded-2xl border border-line p-4 text-[15.5px]">
                <span class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-mint font-bold text-teal">{{ n(i + 1) }}</span>{{ t(l) }}
              </li>
            </ol>
          </div>
          <!-- map: loads only when asked, so the page stays fast and no Google request is made before that -->
          <div v-reveal class="relative aspect-[16/10] overflow-hidden rounded-3xl border border-line bg-mint">
            <iframe v-if="showMap" :src="mapSrc" class="absolute inset-0 h-full w-full border-0" loading="lazy" referrerpolicy="no-referrer-when-downgrade" :title="`${t(b.name)}: ${t('ম্যাপ', 'map')}`" />
            <template v-else>
              <Pic :name="b.photos[1] ?? b.cover" :alt="t(b.name)" sizes="(min-width:1024px) 640px, 92vw" class="opacity-40 blur-[1px]" />
              <div class="absolute inset-0 flex flex-col items-center justify-center gap-3 p-6 text-center">
                <span class="flex h-14 w-14 items-center justify-center rounded-full bg-teal text-white"><AppIcon name="map" :size="26" /></span>
                <button type="button" class="btn-white shadow-xl" @click="showMap = true">{{ t('ম্যাপ দেখুন', 'Show map') }}</button>
                <a :href="b.mapUrl" target="_blank" rel="noopener" class="text-[14.5px] font-bold text-teal underline">{{ t('গুগল ম্যাপে খুলুন', 'Open in Google Maps') }}</a>
              </div>
            </template>
          </div>
        </div>

        <aside class="space-y-5 lg:sticky lg:top-32 lg:self-start">
          <div v-reveal class="rounded-3xl bg-teal p-7 text-white">
            <h2 class="text-[21px] text-white">{{ t('খোলার সময়', 'Opening hours') }}</h2>
            <p class="mt-2 font-head text-[24px] font-bold">{{ t(site.hours) }}</p>
            <p class="text-[14.5px] text-white/80">{{ t(site.hoursNote) }}</p>
            <div class="mt-6 space-y-3 border-t border-white/20 pt-6">
              <a :href="site.hotlineHref" class="flex items-center gap-3 font-bold hover:text-white/80"><AppIcon name="phone" :size="19" /> {{ t('আইপি হটলাইন', 'IP Hotline') }}: {{ n(site.hotlineDisplay) }}</a>
              <a :href="site.mobileHref" class="flex items-center gap-3 hover:text-white/80"><AppIcon name="phone" :size="19" /> {{ t('মোবাইল', 'Mobile') }}: {{ n(site.mobileDisplay) }}</a>
              <a :href="site.whatsapp" target="_blank" rel="noopener" class="flex items-center gap-3 hover:text-white/80"><AppIcon name="whatsapp" :size="19" /> WhatsApp: {{ n(site.whatsappDisplay) }}</a>
            </div>
          </div>
          <div v-reveal class="rounded-3xl border border-line p-7">
            <h2 class="text-[21px]">{{ t('এই শাখার বিশেষজ্ঞ', 'Specialists at this branch') }}</h2>
            <ul class="mt-4 space-y-4">
              <li v-for="d in team" :key="d.slug">
                <NuxtLinkLocale :to="`/doctors/${d.slug}`" class="group flex items-center gap-4">
                  <span class="h-14 w-14 shrink-0 overflow-hidden rounded-full bg-teal">
                    <Pic v-if="d.image" :name="d.image" :alt="t(d.name)" sizes="56px" position="center 20%" />
                    <img v-else src="/images/logo-mark-white.png" alt="" width="202" height="200" class="h-full w-full object-contain p-3">
                  </span>
                  <span class="flex-1"><span class="block font-bold text-ink group-hover:text-teal">{{ t(d.name) }}</span><span class="text-[14px] text-slate">{{ t(d.role) }}</span></span>
                  <AppIcon name="arrow" :size="17" class="text-teal transition group-hover:translate-x-1" />
                </NuxtLinkLocale>
              </li>
            </ul>
            <p class="mt-4 text-[13.5px] text-slate">{{ t('ডাক্তারের দিনভিত্তিক সময়সূচি জানতে কল করুন।', 'Call for doctors’ day-by-day schedule.') }}</p>
          </div>
        </aside>
      </div>
    </section>

    <!-- gallery -->
    <section class="border-t border-line py-16">
      <div class="wrap">
        <h2 class="text-[28px]">{{ t('শাখার ছবি', 'Branch photos') }}</h2>
        <div v-reveal class="mt-8 columns-2 gap-3 sm:columns-3 lg:columns-4">
          <button v-for="(p, i) in b.photos" :key="p" data-stagger type="button" class="group mb-3 block w-full overflow-hidden rounded-2xl" :aria-label="`${t('ছবি দেখুন', 'View photo')} ${n(i + 1)}`" @click="lightbox = i">
            <Pic :name="p" :alt="`${t(b.name)} ${n(i + 1)}`" sizes="(min-width:1024px) 300px, 45vw" class="!h-auto transition duration-700 group-hover:scale-105" />
          </button>
        </div>
      </div>
    </section>

    <section id="book-branch" class="section scroll-mt-32 bg-mint/60">
      <div class="wrap grid gap-10 lg:grid-cols-[.8fr_1.2fr]">
        <div>
          <h2 v-split class="h-section">{{ t(`${b.name.bn}-এ অ্যাপয়েন্টমেন্ট`, `Book at ${b.name.en}`) }}</h2>
          <p v-reveal class="lead mt-4">{{ t('শাখা নির্বাচন করা আছে। ডাক্তার, তারিখ ও সময় বেছে নিয়ে রিকোয়েস্ট পাঠান; আমাদের টিম কল করে কনফার্ম করবে।', 'This branch is already selected. Choose a doctor, date and time and send your request; our team will call to confirm.') }}</p>
          <div v-reveal class="mt-8 space-y-3">
            <p class="font-bold text-ink">{{ t('অন্যান্য শাখা', 'Other branches') }}</p>
            <NuxtLinkLocale v-for="o in others" :key="o.slug" :to="`/branches/${o.slug}`" class="group flex items-center gap-4 rounded-2xl border border-line bg-white p-3 transition hover:border-teal/40">
              <span class="h-14 w-16 shrink-0 overflow-hidden rounded-xl"><Pic :name="o.cover" :alt="t(o.name)" sizes="64px" /></span>
              <span class="flex-1"><span class="block font-bold text-ink group-hover:text-teal">{{ t(o.name) }}</span><span class="text-[14px] text-slate">{{ t(o.short) }}</span></span>
              <AppIcon name="arrow" :size="17" class="mr-2 text-teal" />
            </NuxtLinkLocale>
          </div>
        </div>
        <div v-reveal="'scale'" class="rounded-[32px] border border-line bg-white p-6 sm:p-9"><BookingWizard :branch="b.slug" /></div>
      </div>
    </section>

    <PhotoLightbox v-model="lightbox" :photos="b.photos" :alt="t(b.name)" />
  </div>
</template>
