<script setup lang="ts">
import { gsap } from 'gsap'
import { site, nav, branches } from '~/data/site'
import { methods } from '~/data/methods'

const t = useT()
const localePath = useLocalePath()
const route = useRoute()
const open = ref(false)
const menu = ref<string | null>(null)
const expanded = ref<string | null>(null)
const scrolled = ref(false)
const hidden = ref(false)
const progress = ref(0)
const panel = ref<HTMLElement>()
const menuBtn = ref<HTMLElement>()

// Services and Branches get their own dropdowns built from the data.
const dropdowns = computed(() => ({
  '/services': [
    ...methods.map((m) => ({ to: `/services/${m.slug}`, label: m.name, note: m.time })),
    { to: '/services', label: { bn: 'সব সেবা ও পরিচর্যা', en: 'All services & aftercare' }, note: undefined },
  ],
  '/branches': [
    ...branches.map((b) => ({ to: `/branches/${b.slug}`, label: b.name, note: b.short })),
    { to: '/branches', label: { bn: 'সব শাখা', en: 'All branches' }, note: undefined },
  ],
}))
const childrenOf = (item: (typeof nav)[number]) => item.children ?? (dropdowns.value as Record<string, typeof item.children>)[item.to]

let lastY = 0
const onScroll = () => {
  const y = window.scrollY
  scrolled.value = y > 30
  hidden.value = y > 600 && y > lastY && !open.value && !menu.value
  lastY = y
  const h = document.documentElement.scrollHeight - window.innerHeight
  progress.value = h > 0 ? y / h : 0
}
onMounted(() => { window.addEventListener('scroll', onScroll, { passive: true }); onScroll() })
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))
watch(() => route.fullPath, () => { open.value = false; menu.value = null })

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
    gsap.fromTo(el, { clipPath: `circle(0px at ${cx}px ${cy}px)` }, { clipPath: `circle(${radius}px at ${cx}px ${cy}px)`, duration: 0.85, ease: 'expo.inOut' })
    gsap.fromTo(el.querySelectorAll('[data-m]'), { y: 36, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: 'expo.out', stagger: 0.04, delay: 0.3 })
  } else {
    gsap.to(el, { clipPath: `circle(0px at ${cx}px ${cy}px)`, duration: 0.6, ease: 'expo.inOut', onComplete: () => { gsap.set(el, { display: 'none' }) } })
  }
})

const isActive = (to: string) => {
  const p = localePath(to)
  return to === '/' ? route.path === p : route.path === p || route.path.startsWith(p + '/')
}
</script>

<template>
  <header class="fixed inset-x-0 top-0 z-50 transition-transform duration-500 ease-(--ease-out-soft)" :class="hidden ? '-translate-y-full' : 'translate-y-0'">
    <!-- top bar: IP hotline kept prominent, as the client asked -->
    <div class="overflow-hidden bg-teal text-[13.5px] text-white transition-[max-height] duration-500" :class="scrolled ? 'max-h-0' : 'max-h-12'">
      <div class="mx-auto flex h-10 max-w-[1340px] items-center justify-between gap-4 px-5 sm:px-8">
        <div class="flex min-w-0 items-center gap-5">
          <a :href="site.hotlineHref" class="flex shrink-0 items-center gap-1.5 font-bold hover:text-white/80">
            <AppIcon name="phone" :size="15" /> <span class="hidden sm:inline">{{ t('আইপি হটলাইন', 'IP Hotline') }}:</span> {{ useNum()(site.hotlineDisplay) }}
          </a>
          <a :href="site.mobileHref" class="hidden items-center gap-1.5 hover:text-white/80 md:flex"><AppIcon name="phone" :size="15" /> {{ useNum()(site.mobileDisplay) }}</a>
          <a :href="site.whatsapp" target="_blank" rel="noopener" class="hidden items-center gap-1.5 hover:text-white/80 lg:flex"><AppIcon name="whatsapp" :size="15" /> {{ useNum()(site.whatsappDisplay) }}</a>
        </div>
        <div class="flex items-center gap-4">
          <span class="hidden items-center gap-1.5 text-white/85 xl:flex"><AppIcon name="clock" :size="15" /> {{ t(site.hours) }}</span>
          <NuxtLinkLocale to="/free-consultation" class="hidden font-bold underline-offset-4 hover:underline md:block">{{ t('ফ্রি পরামর্শ', 'Free Consultation') }}</NuxtLinkLocale>
          <LangSwitch light class="scale-90" />
        </div>
      </div>
    </div>

    <!-- main bar -->
    <div
      class="relative border-b transition-[background,box-shadow,border-color] duration-500"
      :class="scrolled ? 'border-line bg-white/95 shadow-[0_10px_40px_-24px_rgba(1,61,47,.4)] backdrop-blur-xl' : 'border-line/60 bg-white'"
      @mouseleave="menu = null"
    >
      <div class="mx-auto flex max-w-[1340px] items-center justify-between gap-5 px-5 transition-[height] duration-500 sm:px-8" :class="scrolled ? 'h-[68px]' : 'h-[84px]'">
        <NuxtLinkLocale to="/" class="shrink-0" :aria-label="t('সাকিনা হেলথ সেন্টার হোম', 'Sakina Health Center home')">
          <BrandLogo :size="scrolled ? 'sm' : 'md'" />
        </NuxtLinkLocale>

        <nav class="hidden items-center xl:flex" :aria-label="t('প্রধান মেনু', 'Main')">
          <div v-for="item in nav.slice(1)" :key="item.to" class="relative" @mouseenter="menu = childrenOf(item) ? item.to : null">
            <NuxtLinkLocale
              :to="item.to"
              class="group relative flex items-center gap-1 whitespace-nowrap px-2.5 py-2 font-head text-[15px] font-bold transition-colors 2xl:px-3.5"
              :class="isActive(item.to) ? 'text-teal' : 'text-ink hover:text-teal'"
              :aria-haspopup="childrenOf(item) ? 'true' : undefined" :aria-expanded="childrenOf(item) ? menu === item.to : undefined"
              @focus="menu = childrenOf(item) ? item.to : null"
            >
              {{ t(item.label) }}
              <AppIcon v-if="childrenOf(item)" name="chevron-down" :size="14" class="transition-transform duration-300" :class="menu === item.to ? 'rotate-180' : ''" />
              <span class="absolute inset-x-2.5 -bottom-0.5 h-[2.5px] origin-left rounded-full bg-green transition-transform duration-500 ease-(--ease-out-soft)" :class="isActive(item.to) ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'" />
            </NuxtLinkLocale>
            <Transition enter-active-class="transition duration-300 ease-(--ease-out-soft)" enter-from-class="opacity-0 translate-y-2" leave-active-class="transition duration-200" leave-to-class="opacity-0 translate-y-1">
              <div v-if="menu === item.to && childrenOf(item)" class="absolute left-0 top-full w-[300px] pt-3">
                <ul class="overflow-hidden rounded-2xl border border-line bg-white p-2 shadow-[0_30px_60px_-24px_rgba(1,61,47,.35)]">
                  <li v-for="c in childrenOf(item)" :key="c.to">
                    <NuxtLinkLocale :to="c.to" class="block rounded-xl px-4 py-3 transition hover:bg-mint" @click="menu = null">
                      <span class="block font-head text-[15.5px] font-bold text-ink">{{ t(c.label) }}</span>
                      <span v-if="c.note" class="block text-[13.5px] text-slate">{{ t(c.note) }}</span>
                    </NuxtLinkLocale>
                  </li>
                </ul>
              </div>
            </Transition>
          </div>
        </nav>

        <div class="flex items-center gap-2.5">
          <a :href="site.hotlineHref" class="hidden h-11 w-11 items-center justify-center rounded-full bg-mint text-teal transition hover:bg-teal hover:text-white md:flex xl:hidden" :aria-label="t('কল করুন', 'Call us')">
            <AppIcon name="phone" :size="19" />
          </a>
          <NuxtLinkLocale v-magnetic to="/book" class="btn-teal hidden !px-5 !py-3 text-[15px] sm:inline-flex">
            <AppIcon name="calendar" :size="17" /> {{ t('অ্যাপয়েন্টমেন্ট নিন', 'Book Appointment') }}
          </NuxtLinkLocale>
          <button
            ref="menuBtn" type="button"
            class="relative z-[70] flex h-11 w-11 items-center justify-center rounded-full transition xl:hidden"
            :class="open ? 'bg-white text-teal' : 'bg-teal text-white'"
            :aria-expanded="open" aria-controls="mobile-menu" :aria-label="t('মেনু', 'Menu')"
            @click="open = !open"
          >
            <AppIcon :name="open ? 'close' : 'menu'" :size="21" />
          </button>
        </div>
      </div>
      <span class="absolute bottom-0 left-0 h-[3px] w-full origin-left bg-gradient-to-r from-teal to-green" :style="{ transform: `scaleX(${progress})` }" />
    </div>
  </header>

  <!-- mobile menu -->
  <div id="mobile-menu" ref="panel" class="fixed inset-0 z-[60] hidden flex-col overflow-y-auto bg-teal pattern-stars text-white" :aria-hidden="!open">
    <div class="wrap flex min-h-full flex-col pb-10 pt-28">
      <nav class="flex flex-col" :aria-label="t('মোবাইল মেনু', 'Mobile')">
        <template v-for="item in nav" :key="item.to">
          <div data-m class="border-b border-white/15">
            <div class="flex items-center justify-between">
              <NuxtLinkLocale :to="item.to" class="flex-1 py-3.5 font-head text-[22px] font-bold" :class="isActive(item.to) ? 'text-lime' : ''">{{ t(item.label) }}</NuxtLinkLocale>
              <button v-if="childrenOf(item)" type="button" class="flex h-11 w-11 items-center justify-center" :aria-expanded="expanded === item.to" :aria-label="t('আরও দেখুন', 'Show more')" @click="expanded = expanded === item.to ? null : item.to">
                <AppIcon name="chevron-down" :size="20" class="transition-transform" :class="expanded === item.to ? 'rotate-180' : ''" />
              </button>
            </div>
            <ul v-if="childrenOf(item) && expanded === item.to" class="pb-3 pl-3">
              <li v-for="c in childrenOf(item)" :key="c.to"><NuxtLinkLocale :to="c.to" class="block py-2 text-[17px] text-white/85">{{ t(c.label) }}</NuxtLinkLocale></li>
            </ul>
          </div>
        </template>
        <NuxtLinkLocale data-m to="/free-consultation" class="border-b border-white/15 py-3.5 font-head text-[22px] font-bold">{{ t('ফ্রি পরামর্শ', 'Free Consultation') }}</NuxtLinkLocale>
      </nav>
      <div data-m class="mt-8 flex flex-wrap items-center gap-3">
        <NuxtLinkLocale to="/book" class="btn-white"><AppIcon name="calendar" :size="18" /> {{ t('অ্যাপয়েন্টমেন্ট নিন', 'Book Appointment') }}</NuxtLinkLocale>
        <a :href="site.hotlineHref" class="btn-line-light"><AppIcon name="phone" :size="18" /> {{ useNum()(site.hotlineDisplay) }}</a>
      </div>
      <div data-m class="mt-8"><LangSwitch light /></div>
    </div>
  </div>
</template>
