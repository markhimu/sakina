<script setup lang="ts">
import { site, branches } from '~/data/site'
const n = useNum()
useHead({ title: () => 'Contact Us' })

const channels = computed(() => [
  { icon: 'phone', label: 'Hotline', value: n(site.phone), href: site.phoneHref },
  { icon: 'whatsapp', label: 'WhatsApp', value: n(site.phone), href: site.whatsapp },
  { icon: 'phone', label: 'Office', value: n(site.hotline), href: site.hotlineHref },
  { icon: 'mail', label: 'Email', value: site.email, href: `mailto:${site.email}` },
])
</script>

<template>
  <div>
    <PageHero
      crumb="Contact"
      title="কথা বলুন আমাদের সাথে"
      lead="Call, WhatsApp, Email অথবা সরাসরি আমাদের যেকোনো Branch-এ চলে আসুন।"
    />
    <section class="py-20">
      <div class="wrap">
        <div v-reveal class="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <a
            v-for="c in channels" :key="c.label" v-tilt="5" data-stagger :href="c.href" :target="c.href.startsWith('http') ? '_blank' : undefined" rel="noopener"
            class="group rounded-[28px] border border-line bg-white p-7 transition hover:border-teal hover:shadow-[0_30px_60px_-40px_rgba(1,61,47,.6)]"
          >
            <span class="flex h-14 w-14 items-center justify-center rounded-2xl bg-mint text-teal transition group-hover:bg-teal group-hover:text-white"><AppIcon :name="c.icon" :size="26" /></span>
            <p class="mt-5 text-[14.5px] text-slate">{{ c.label }}</p>
            <p class="mt-1 break-all font-head text-[20px] font-bold text-ink">{{ c.value }}</p>
          </a>
        </div>
      </div>
    </section>
    <section class="pb-24 lg:pb-32">
      <div class="wrap grid gap-14 lg:grid-cols-2">
        <div>
          <h2 v-split class="h-section">Send Message</h2>
          <div v-reveal class="mt-8"><ConsultForm kind="contact" /></div>
        </div>
        <div>
          <h2 v-split class="h-section">Branch Address</h2>
          <ul v-reveal class="mt-8 space-y-4">
            <li v-for="b in branches" :key="b.slug" data-stagger>
              <NuxtLink :to="`/branches#${b.slug}`" class="group flex gap-5 rounded-[28px] bg-mint p-6 transition hover:bg-teal hover:text-white">
                <AppIcon name="map" :size="24" class="mt-1 text-teal group-hover:text-lime" />
                <span><strong class="block font-head text-[21px] text-ink group-hover:text-white">{{ b.name }}</strong><span class="text-[16px]">{{ b.address }}</span></span>
              </NuxtLink>
            </li>
          </ul>
          <div class="mt-8 flex gap-3">
            <a v-for="(href, k) in site.social" :key="k" :href="href" target="_blank" rel="noopener" :aria-label="k" class="flex h-12 w-12 items-center justify-center rounded-full bg-teal text-white transition hover:-translate-y-1 hover:bg-green">
              <AppIcon :name="k" :size="20" />
            </a>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
