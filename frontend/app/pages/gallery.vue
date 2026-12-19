<script setup lang="ts">
import { gsap } from 'gsap'
import { reels, videoCategories, branches, site, type VideoCat } from '~/data/site'

// Gallery: videos by category (as the client asked) and photo albums for each branch.
const t = useT()
const n = useNum()
useHead({ title: () => t('গ্যালারি', 'Gallery') })

const tab = ref<'videos' | 'photos'>('videos')
const cat = ref<VideoCat | 'all'>('all')
const shown = computed(() => (cat.value === 'all' ? reels : reels.filter((r) => r.cat === cat.value)))
const count = (k: VideoCat) => reels.filter((r) => r.cat === k).length
const album = ref(branches[0]!.slug)
const albumObj = computed(() => branches.find((b) => b.slug === album.value)!)
const lightbox = ref<number | null>(null)
const grid = ref<HTMLElement>()

watch([shown, album, tab], async () => {
  await nextTick()
  if (grid.value && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) gsap.fromTo(grid.value.children, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: 'expo.out', stagger: 0.05 })
})
</script>

<template>
  <div>
    <PageHero
      :crumbs="[{ to: '/reviews', label: t('অভিভাবকদের মতামত', 'Patient Reviews') }, { label: t('গ্যালারি', 'Gallery') }]"
      :title="t('গ্যালারি', 'Gallery')"
      :lead="t('ডাক্তারের কথা, অভিভাবক ও শিশুর অভিজ্ঞতা, সচেতনতা ও পরিচর্যার ভিডিও; সাথে আমাদের তিনটি শাখার ছবি।', 'Doctor talks, parents’ and children’s experiences, awareness and aftercare videos, plus photos of our three branches.')"
    >
      <div class="inline-flex rounded-full bg-mint p-1" role="tablist">
        <button type="button" role="tab" class="rounded-full px-6 py-2.5 font-bold transition" :class="tab === 'videos' ? 'bg-teal text-white' : 'text-teal'" :aria-selected="tab === 'videos'" @click="tab = 'videos'"><AppIcon name="play" :size="15" class="mr-1.5 inline" />{{ t('ভিডিও', 'Videos') }}</button>
        <button type="button" role="tab" class="rounded-full px-6 py-2.5 font-bold transition" :class="tab === 'photos' ? 'bg-teal text-white' : 'text-teal'" :aria-selected="tab === 'photos'" @click="tab = 'photos'"><AppIcon name="image" :size="15" class="mr-1.5 inline" />{{ t('শাখার ছবি', 'Branch photos') }}</button>
      </div>
    </PageHero>

    <section class="section">
      <div class="wrap">
        <template v-if="tab === 'videos'">
          <div class="flex flex-wrap gap-2.5" role="group" :aria-label="t('ভিডিও ক্যাটাগরি', 'Video categories')">
            <button type="button" class="chip" :class="cat === 'all' ? 'chip-on' : ''" :aria-pressed="cat === 'all'" @click="cat = 'all'">{{ t('সব', 'All') }} ({{ n(reels.length) }})</button>
            <button v-for="c in videoCategories" :key="c.key" type="button" class="chip" :class="cat === c.key ? 'chip-on' : ''" :aria-pressed="cat === c.key" @click="cat = c.key">{{ t(c.label) }} ({{ n(count(c.key)) }})</button>
          </div>
          <div ref="grid" class="mt-10 grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-4">
            <div v-for="r in shown" :key="r.image">
              <ReelCard :reel="r" show-cat />
              <p class="mt-3 font-head text-[16.5px] font-bold text-ink">{{ t(r.title) }}</p>
            </div>
          </div>
          <div v-if="!shown.length" class="rounded-3xl border border-dashed border-line p-12 text-center">
            <p class="text-[16.5px]">{{ t('এই ক্যাটাগরিতে শীঘ্রই নতুন ভিডিও আসছে। ততক্ষণ আমাদের ইউটিউব ও ফেসবুকে দেখুন।', 'New videos in this category are coming soon. Meanwhile, see our YouTube and Facebook.') }}</p>
          </div>
          <div class="mt-12 flex flex-wrap gap-3">
            <a :href="site.social.youtube" target="_blank" rel="noopener" class="btn-teal"><AppIcon name="youtube" :size="19" /> {{ t('ইউটিউব চ্যানেল', 'YouTube channel') }}</a>
            <a :href="site.social.facebook" target="_blank" rel="noopener" class="btn-line"><AppIcon name="facebook" :size="18" /> {{ t('ফেসবুক পেজ', 'Facebook page') }}</a>
          </div>
        </template>

        <template v-else>
          <div class="flex flex-wrap gap-2.5" role="group" :aria-label="t('শাখা', 'Branch')">
            <button v-for="b in branches" :key="b.slug" type="button" class="chip" :class="album === b.slug ? 'chip-on' : ''" :aria-pressed="album === b.slug" @click="album = b.slug">{{ t(b.name) }} ({{ n(b.photos.length) }})</button>
          </div>
          <div ref="grid" class="mt-10 columns-2 gap-4 sm:columns-3 lg:columns-4">
            <button v-for="(p, i) in albumObj.photos" :key="p" type="button" class="group mb-4 block w-full overflow-hidden rounded-2xl" :aria-label="`${t('ছবি দেখুন', 'View photo')} ${n(i + 1)}`" @click="lightbox = i">
              <Pic :name="p" :alt="`${t(albumObj.name)} ${n(i + 1)}`" sizes="(min-width:1024px) 300px, 45vw" class="!h-auto transition duration-700 group-hover:scale-105" />
            </button>
          </div>
          <NuxtLinkLocale :to="`/branches/${albumObj.slug}`" class="link-arrow mt-6">{{ t(albumObj.name) }}: {{ t('বিস্তারিত ও অ্যাপয়েন্টমেন্ট', 'details and booking') }} <AppIcon name="arrow" :size="17" /></NuxtLinkLocale>
        </template>
      </div>
    </section>
    <PhotoLightbox v-model="lightbox" :photos="albumObj.photos" :alt="t(albumObj.name)" />
    <CtaBand />
  </div>
</template>
