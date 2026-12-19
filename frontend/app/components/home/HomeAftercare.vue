<script setup lang="ts">
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { recovery } from '~/data/methods'
import type { L } from '~/composables/useLang'

// The care path, from booking to full recovery. The line fills as you scroll; each step lights up when reached.
const t = useT()
const root = ref<HTMLElement>()
const steps: { when: L; title: L; text: L; icon: string }[] = [
  { icon: 'phone', when: { bn: 'খৎনার আগে', en: 'Before' }, title: { bn: 'পরামর্শ ও পদ্ধতি নির্বাচন', en: 'Consultation and choice of method' }, text: { bn: 'বয়স, শারীরিক গঠন ও প্রয়োজন দেখে স্পেশালিস্ট উপযুক্ত পদ্ধতি ঠিক করেন। চাইলে আগে এসে সেন্টার দেখে যেতে পারেন।', en: 'The specialist picks the right method for your child’s age, build and needs. You can visit the centre first.' } },
  { icon: 'heart', when: { bn: 'খৎনার দিন', en: 'The day' }, title: { bn: '৮–১২ মিনিটের প্রক্রিয়া', en: 'An 8–12 minute procedure' }, text: { bn: 'অ্যানেস্থেটিক স্প্রে ও লোকাল অ্যানেস্থেসিয়া, শিশুবান্ধব ওটি, আর বাবা-মা থাকেন পাশে।', en: 'Numbing spray and local anaesthetic, a child-friendly theatre, and parents close by.' } },
  { icon: 'sparkle', when: { bn: '৩য় দিন', en: 'Day 3' }, title: { bn: 'ডিভাইস অপসারণ', en: 'Device removal' }, text: { bn: 'সেন্টারে এসে ১০–৩০ সেকেন্ডে ডিভাইস খুলে নেওয়া হয়। প্রথম তিন দিন নিয়মিত গোসল এটি সহজ করে।', en: 'The device comes off at the centre in 10–30 seconds. Regular baths in the first three days make it easier.' } },
  { icon: 'book', when: { bn: '৭–১৫ দিন', en: 'Days 7–15' }, title: { bn: 'সেরে ওঠা', en: 'Healing' }, text: { bn: 'সাধারণত ৭–১৫ দিনে ক্ষত অনেকটাই সেরে আসে; অনেক শিশু ৭–৮ দিনের মধ্যেই স্কুলে ফেরে।', en: 'The wound is usually largely healed in 7–15 days; many children are back at school in 7–8 days.' } },
  { icon: 'shield', when: { bn: 'এক মাস পর্যন্ত', en: 'Up to a month' }, title: { bn: 'কেয়ার সার্ভিস ও ফলোআপ', en: 'Care service and follow-up' }, text: { bn: 'চিকিৎসকের পরামর্শ অনুযায়ী নিয়মিত ফলোআপ; খৎনার পর এক মাস পর্যন্ত আমাদের কেয়ার সার্ভিস চলে।', en: 'Follow-ups as the doctor advises; our care service continues for up to a month.' } },
]
const reached = ref<boolean[]>(steps.map(() => false))
let ctx: gsap.Context | undefined

onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { reached.value = steps.map(() => true); return }
  ctx = gsap.context(() => {
    gsap.fromTo('[data-j-line]', { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '[data-j-list]', start: 'top 60%', end: 'bottom 60%', scrub: 0.6 } })
    gsap.utils.toArray<HTMLElement>('[data-j-step]').forEach((step, i) => {
      ScrollTrigger.create({ trigger: step, start: 'top 60%', onEnter: () => { reached.value[i] = true }, onLeaveBack: () => { reached.value[i] = false } })
      gsap.from(step.querySelector('[data-j-card]'), { x: i % 2 ? 50 : -50, opacity: 0, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: step, start: 'top 82%', once: true } })
    })
  }, root.value)
})
onBeforeUnmount(() => ctx?.revert())
</script>

<template>
  <section ref="root" class="section relative overflow-hidden">
    <div class="wrap relative">
      <div class="mx-auto max-w-2xl text-center">
        <h2 v-split class="h-section">{{ t('খৎনার পরেও আমরা পাশে আছি', 'We stay with you after the procedure') }}</h2>
        <p v-reveal class="lead mt-4">{{ t(recovery.lead) }}</p>
      </div>
      <div data-j-list class="relative mx-auto mt-14 max-w-5xl">
        <span class="absolute bottom-0 left-[22px] top-0 w-[3px] rounded-full bg-teal/10 lg:left-1/2 lg:-translate-x-1/2" />
        <span data-j-line class="absolute bottom-0 left-[22px] top-0 w-[3px] origin-top rounded-full bg-gradient-to-b from-teal to-green lg:left-1/2 lg:-translate-x-1/2" />
        <ol class="space-y-8 lg:space-y-3">
          <li v-for="(s, i) in steps" :key="i" data-j-step class="relative grid pl-16 lg:grid-cols-2 lg:pl-0">
            <span class="absolute left-0 top-3 z-10 flex h-[47px] w-[47px] items-center justify-center rounded-full border-[3px] transition-all duration-700 ease-(--ease-out-soft) lg:left-1/2 lg:-translate-x-1/2" :class="reached[i] ? 'scale-110 border-teal bg-teal text-white shadow-[0_0_0_8px_rgba(3,129,97,.12)]' : 'border-teal/20 bg-white text-slate'">
              <AppIcon :name="s.icon" :size="19" />
            </span>
            <div data-j-card :class="i % 2 ? 'lg:col-start-2 lg:pl-16' : 'lg:pr-16 lg:text-right'">
              <div class="rounded-3xl border border-line bg-white p-6 sm:p-7">
                <p class="font-head text-[14.5px] font-bold text-green">{{ t(s.when) }}</p>
                <h3 class="mt-1 text-[21px]">{{ t(s.title) }}</h3>
                <p class="mt-2 text-[15.5px]">{{ t(s.text) }}</p>
              </div>
            </div>
          </li>
        </ol>
      </div>
      <div v-reveal class="mx-auto mt-12 flex max-w-3xl items-start gap-4 rounded-3xl border border-red-200 bg-red-50/60 p-6">
        <AppIcon name="info" :size="24" class="mt-0.5 shrink-0 text-red-600" />
        <p class="text-[15.5px] text-ink">{{ t(recovery.redFlags) }}</p>
      </div>
      <div class="mt-8 text-center"><NuxtLinkLocale to="/services#aftercare" class="link-arrow">{{ t('রিকভারির বিস্তারিত নির্দেশনা', 'Full recovery guidance') }} <AppIcon name="arrow" :size="17" /></NuxtLinkLocale></div>
    </div>
  </section>
</template>
