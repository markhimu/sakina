<script setup lang="ts">
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { journey } from '~/data/site'

// The real care path, from the clinic's follow-up schedule. The line fills as you scroll; each step lights up when reached.
const root = ref<HTMLElement>()
const reached = ref<boolean[]>(journey.map(() => false))
let ctx: gsap.Context | undefined

onMounted(() => {
  const el = root.value!
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { reached.value = journey.map(() => true); return }
  ctx = gsap.context(() => {
    gsap.fromTo('[data-j-line]', { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '[data-j-list]', start: 'top 60%', end: 'bottom 60%', scrub: 0.6 } })
    gsap.utils.toArray<HTMLElement>('[data-j-step]').forEach((step, i) => {
      ScrollTrigger.create({ trigger: step, start: 'top 60%', onEnter: () => { reached.value[i] = true }, onLeaveBack: () => { reached.value[i] = false } })
      gsap.from(step.querySelector('[data-j-card]'), { x: i % 2 ? 60 : -60, opacity: 0, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: step, start: 'top 80%', once: true } })
    })
  }, el)
})
onBeforeUnmount(() => ctx?.revert())
</script>

<template>
  <section ref="root" class="relative overflow-hidden bg-mint py-24 lg:py-32">
    <div class="absolute inset-0 pattern-stars-teal" />
    <div class="wrap relative">
      <div class="mx-auto max-w-2xl text-center">
        <h2 v-split class="h-section">Booking থেকে পুরো সুস্থতা পর্যন্ত, প্রতিটি ধাপে আমরা পাশে আছি</h2>
        <p v-reveal class="lead mt-5">Procedure মাত্র 15 মিনিটের, কিন্তু আমাদের Care চলে পুরো 10 দিন।</p>
      </div>

      <div data-j-list class="relative mx-auto mt-16 max-w-5xl">
        <!-- track -->
        <span class="absolute bottom-0 left-[22px] top-0 w-[3px] rounded-full bg-teal/10 lg:left-1/2 lg:-translate-x-1/2" />
        <span data-j-line class="absolute bottom-0 left-[22px] top-0 w-[3px] origin-top rounded-full bg-gradient-to-b from-teal via-green to-lime lg:left-1/2 lg:-translate-x-1/2" />

        <ol class="space-y-10 lg:space-y-4">
          <li v-for="(s, i) in journey" :key="i" data-j-step class="relative grid pl-16 lg:grid-cols-2 lg:pl-0">
            <span
              class="absolute left-0 top-3 z-10 flex h-[47px] w-[47px] items-center justify-center rounded-full border-[3px] font-head text-[16px] font-bold transition-all duration-700 ease-(--ease-out-soft) lg:left-1/2 lg:-translate-x-1/2"
              :class="reached[i] ? 'scale-110 border-teal bg-teal text-white shadow-[0_0_0_8px_rgba(3,129,97,.12)]' : 'border-teal/20 bg-white text-slate'"
            >
              <AppIcon :name="['phone', 'heart', 'sparkle', 'phone', 'gift'][i]" :size="19" />
            </span>
            <div data-j-card :class="i % 2 ? 'lg:col-start-2 lg:pl-16' : 'lg:pr-16 lg:text-right'">
              <div class="rounded-[28px] bg-white p-6 shadow-[0_30px_60px_-40px_rgba(1,61,47,.5)] sm:p-7">
                <p class="font-head text-[15px] font-bold text-green">{{ s.when }}</p>
                <h3 class="mt-1 text-[24px]">{{ s.title }}</h3>
                <p class="mt-2 text-[16px]">{{ s.text }}</p>
              </div>
            </div>
          </li>
        </ol>
      </div>
    </div>
  </section>
</template>
