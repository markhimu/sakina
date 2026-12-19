<script setup lang="ts">
import { site } from '~/data/site'

const t = useT()
const show = ref(false)
const top = ref(false)
const onScroll = () => { show.value = window.scrollY > 300; top.value = window.scrollY > 1400 }
onMounted(() => { window.addEventListener('scroll', onScroll, { passive: true }); onScroll() })
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))
const toTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })
</script>

<template>
  <div class="fixed bottom-5 right-4 z-40 flex flex-col items-end gap-3 transition duration-500 ease-(--ease-out-soft) sm:right-6" :class="show ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-6 opacity-0'">
    <button type="button" class="flex h-11 w-11 items-center justify-center rounded-full bg-white text-teal shadow-lg ring-1 ring-line transition hover:bg-mint max-sm:hidden" :class="top ? 'scale-100' : 'pointer-events-none scale-0'" :aria-label="t('উপরে যান', 'Back to top')" @click="toTop">
      <AppIcon name="arrow" :size="18" class="-rotate-90" />
    </button>
    <a :href="site.hotlineHref" class="flex h-13 w-13 items-center justify-center rounded-full bg-teal text-white shadow-[0_12px_30px_-8px_rgba(3,129,97,.7)] transition hover:scale-110" :aria-label="t('আইপি হটলাইনে কল করুন', 'Call the IP hotline')">
      <AppIcon name="phone" :size="22" />
    </a>
    <a :href="site.whatsapp" target="_blank" rel="noopener" class="group pulse-ring relative flex h-15 items-center gap-2 rounded-full bg-[#25d366] px-4 text-[#25d366] shadow-[0_12px_30px_-8px_rgba(37,211,102,.8)]" aria-label="WhatsApp">
      <AppIcon name="whatsapp" :size="28" class="text-white" />
      <span class="max-w-0 overflow-hidden whitespace-nowrap font-head text-[15px] font-bold text-white transition-[max-width] duration-500 group-hover:max-w-40">{{ t('মেসেজ দিন', 'Chat with us') }}</span>
    </a>
  </div>
</template>
