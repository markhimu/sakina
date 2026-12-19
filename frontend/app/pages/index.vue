<script setup lang="ts">
import { site, branches, faqs } from '~/data/site'

const t = useT()
useHead({ title: () => t('নিরাপদ ও স্বস্তিদায়ক খৎনা', 'Safe, comfortable circumcision in Dhaka') })

// Structured data: the clinic with its three branches, plus the home-page FAQ.
useHead(() => ({
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'MedicalClinic',
        name: 'Sakina Health Center',
        alternateName: 'সাকিনা হেলথ সেন্টার',
        url: 'https://sakinahealthcenter.com',
        logo: 'https://sakinahealthcenter.com/images/logo-stack-teal.png',
        telephone: '+8809639939390',
        email: site.email,
        foundingDate: '2020',
        sameAs: Object.values(site.social),
        department: branches.map((b) => ({
          '@type': 'MedicalClinic',
          name: `Sakina Health Center, ${b.name.en}`,
          address: { '@type': 'PostalAddress', streetAddress: b.address.en, addressLocality: 'Dhaka', addressCountry: 'BD' },
          openingHours: 'Mo-Su 11:00-19:00',
          hasMap: b.mapUrl,
        })),
      }),
    },
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqs.filter((f) => f.tags.includes('home')).map((f) => ({ '@type': 'Question', name: t(f.q), acceptedAnswer: { '@type': 'Answer', text: t(f.a) } })),
      }),
    },
  ],
}))
</script>

<template>
  <div>
    <HomeHeroSlider />
    <HomePositioning />
    <HomeWorries />
    <HomeMethods />
    <HomeDoctors />
    <HomeStories />
    <HomeAftercare />
    <HomeBranches />
    <HomeFaq />
    <CtaBand />
  </div>
</template>
