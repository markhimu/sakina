<script setup lang="ts">
import { gsap } from 'gsap'
import { site, nav, moreNav, methods } from '~/data/site'
const route = useRoute()
const open = ref(false)
const mega = ref(false)
const scrolled = ref(false)
const hidden = ref(false)
const progress = ref(0)
const panel = ref<HTMLElement>()
const menuBtn = ref<HTMLElement>()

let lastY = 0
const onScroll = () => {
  const y = window.scrollY
  scrolled.value = y > 30
  hidden.value = y > 500 && y > lastY && !open.value && !mega.value
  lastY = y
  const h = document.documentElement.scrollHeight - window.innerHeight
  progress.value = h > 0 ? y / h : 0
}
onMounted(() => { window.addEventListener('scroll', onScroll, { passive: true }); onScroll() })
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))

watch(() => route.fullPath, () => { open.value = false; mega.value = false })

// Mobile menu opens as a circle growing out of the menu button.
watch(open, async (v) => {
  document.documentElement.style.overflow = v ? 'hidden' : ''
  await nextTick()
  const el = panel.value
  if (!el) return
  const r = menuBtn.value?.getBoundingClientRect()
  const cx = r ? r.left + r.width / 2 : window.innerWidth - 40
  const cy = r ? r.top + r.height / 2 : 40
  const radius = Math.hypot(Math.max(cx, window.innerWidth - cx), Math.max(cy, window.innerHeight - cy))
  if (v) {
    gsap.set(el, { display: 'flex' })
    gsap.fromTo(el, { clipPath: `circle(0px at ${cx}px ${cy}px)` }, { clipPath: `circle(${radius}px at ${cx}px ${cy}px)`, duration: 0.9, ease: 'expo.inOut' })
    gsap.fromTo(el.querySelectorAll('[data-m]'), { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: 'expo.out', stagger: 0.05, delay: 0.35 })
  } else {
    gsap.to(el, { clipPath: `circle(0px at ${cx}px ${cy}px)`, duration: 0.7, ease: 'expo.inOut', onComplete: () => { gsap.set(el, { display: 'none' }) } })
  }
})

const isActive = (to: string) => (to === '/' ? route.path === '/' : route.path.startsWith(to))
</script>

<template>
  <header
    class="fixed inset-x-0 top-0 z-50 transition-transform duration-500 ease-(--ease-out-soft)"
    :class="hidden ? '-translate-y-full' : 'translate-y-0'"
  >
    <!-- top bar -->
    <div
      class="overflow-hidden bg-teal-night text-[13.5px] text-white/85 transition-[max-height] duration-500"
      :class="scrolled ? 'max-h-0' : 'max-h-12'"
    >
      <div class="wrap flex h-10 items-center justify-between gap-4">
        <div class="flex items-center gap-5">
          <a :href="site.phoneHref" class="flex items-center gap-1.5 hover:text-white"><AppIcon name="phone" :size="15" /> {{ useNum()(site.phone) }}</a>
          <a :href="`mailto:${site.email}`" class="hidden items-center gap-1.5 hover:text-white md:flex"><AppIcon name="mail" :size="15" /> {{ site.email }}</a>
          <NuxtLink to="/branches" class="hidden items-center gap-1.5 hover:text-white lg:flex"><AppIcon name="map" :size="15" /> Mirpur, Shonir Akhra & Banasree</NuxtLink>
        </div>
        <div class="flex items-center gap-4">
          <div class="hidden items-center gap-3 sm:flex">
            <a v-for="(href, k) in site.social" :key="k" :href="href" target="_blank" rel="noopener" :aria-label="k" class="text-white/70 transition hover:text-white">
              <AppIcon :name="k" :size="16" />
            </a>
          </div>
        </div>
      </div>
    </div>

    <!-- main bar -->
    <div
      class="relative border-b transition-[background,box-shadow,border-color] duration-500"
      :class="scrolled ? 'border-line/70 bg-white/90 shadow-[0_10px_40px_-20px_rgba(1,61,47,.35)] backdrop-blur-xl' : 'border-transparent bg-white'"
      @mouseleave="mega = false"
    >
      <div class="wrap flex items-center justify-between gap-6 transition-[height] duration-500" :class="scrolled ? 'h-[70px]' : 'h-[84px]'">
        <NuxtLink to="/" class="shrink-0" aria-label="Sakina Health Center home">
          <BrandLogo :compact="scrolled" />
        </NuxtLink>

        <nav class="hidden items-center gap-1 xl:flex" aria-label="Main">
          <template v-for="item in nav" :key="item.to">
            <NuxtLink
              :to="item.to"
              class="group relative flex items-center gap-1 whitespace-nowrap rounded-full px-3 py-2 font-head text-[16.5px] font-semibold transition-colors 2xl:px-3.5"
              :class="isActive(item.to) ? 'text-teal' : 'text-ink hover:text-teal'"
              @mouseenter="mega = !!item.mega"
              @focus="mega = !!item.mega"
            >
              {{ item.label }}
              <AppIcon v-if="item.mega" name="chevron-down" :size="15" class="transition-transform duration-300" :class="mega ? 'rotate-180' : ''" />
              <span
                class="absolute inset-x-3.5 -bottom-0.5 h-[2.5px] origin-left rounded-full bg-green transition-transform duration-500 ease-(--ease-out-soft)"
                :class="isActive(item.to) ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'"
              />
            </NuxtLink>
          </template>
        </nav>

        <div class="flex items-center gap-2.5">
          <a :href="site.phoneHref" class="hidden h-11 w-11 items-center justify-center rounded-full bg-mint text-teal transition hover:bg-teal hover:text-white md:flex" aria-label="কল করুন">
            <AppIcon name="phone" :size="19" />
          </a>
          <NuxtLink v-magnetic to="/book" class="btn-teal hidden !px-6 !py-3 sm:inline-flex">
            <AppIcon name="calendar" :size="18" /> Book Appointment
          </NuxtLink>
          <button
            ref="menuBtn" type="button"
            class="relative z-[70] flex h-11 w-11 items-center justify-center rounded-full transition xl:hidden"
            :class="open ? 'bg-white text-teal' : 'bg-teal text-white'"
            :aria-expanded="open" aria-controls="mobile-menu" aria-label="মেনু"
            @click="open = !open"
          >
            <AppIcon :name="open ? 'close' : 'menu'" :size="21" />
          </button>
        </div>
      </div>

      <!-- methods mega menu -->
      <Transition
        enter-active-class="transition duration-500 ease-(--ease-out-soft)" enter-from-class="opacity-0 -translate-y-3"
        leave-active-class="transition duration-300" leave-to-class="opacity-0 -translate-y-2"
      >
        <div v-if="mega" class="absolute inset-x-0 top-full hidden border-t border-line bg-white shadow-[0_40px_60px_-30px_rgba(1,61,47,.35)] xl:block">
          <div class="wrap grid grid-cols-[1fr_1fr_1fr_.9fr] gap-6 py-8">
            <NuxtLink v-for="m in methods" :key="m.slug" :to="`/services/${m.slug}`" class="group flex gap-4 rounded-3xl p-3 transition hover:bg-mint">
              <div class="arch-sm h-28 w-22 shrink-0">
                <Pic :name="m.image" :alt="m.name" sizes="100px" class="transition duration-700 group-hover:scale-110" />
              </div>
              <div class="pt-2">
                <p class="font-head text-[18px] font-bold leading-tight text-ink group-hover:text-teal">{{ m.name }}</p>
                <p class="mt-1 text-[14px] leading-snug text-body">{{ m.time }}<br>{{ m.bestFor }}</p>
                <span class="link-arrow mt-2 text-[14px]">Details <AppIcon name="arrow" :size="15" /></span>
              </div>
            </NuxtLink>
            <div class="rounded-3xl bg-teal p-6 text-white pattern-stars">
              <p class="font-head text-[20px] font-bold leading-tight">কোন Method বাবুর জন্য ঠিক?</p>
              <p class="mt-2 text-[14.5px] text-white/80">বয়স ও ওজন জানিয়ে Free Consultation নিন।</p>
              <NuxtLink to="/free-consultation" class="btn-white mt-4 !py-2.5 !text-[15px]">Free Consultation</NuxtLink>
            </div>
          </div>
        </div>
      </Transition>

      <!-- scroll progress -->
      <span class="absolute bottom-0 left-0 h-[3px] w-full origin-left bg-gradient-to-r from-teal via-green to-lime" :style="{ transform: `scaleX(${progress})` }" />
    </div>
  </header>

  <!-- mobile menu -->
  <div
    id="mobile-menu" ref="panel"
    class="fixed inset-0 z-[60] hidden flex-col overflow-y-auto bg-teal-deep pattern-stars text-white"
    :aria-hidden="!open"
  >
    <div class="wrap flex min-h-full flex-col pb-10 pt-28">
      <nav class="flex flex-col" aria-label="Mobile">
        <NuxtLink
          v-for="item in [...nav, ...moreNav]" :key="item.to" :to="item.to" data-m
          class="flex items-center justify-between border-b border-white/10 py-3.5 font-head text-[26px] font-bold leading-tight"
          :class="isActive(item.to) ? 'text-lime' : ''"
        >
          {{ item.label }} <AppIcon name="arrow-up-right" :size="20" class="opacity-50" />
        </NuxtLink>
      </nav>
      <div data-m class="mt-8 flex flex-wrap items-center gap-3">
        <a :href="site.phoneHref" class="btn-white"><AppIcon name="phone" :size="18" /> {{ useNum()(site.phone) }}</a>
        <a :href="site.whatsapp" target="_blank" rel="noopener" class="btn-green"><AppIcon name="whatsapp" :size="18" /> WhatsApp</a>
      </div>
    </div>
  </div>
</template>
