<script setup lang="ts">
import { site, branches } from '~/data/site'
useHead({ title: () => "নিরাপদ সুন্নাতে খৎনা" })
useSchemaOrg()

function useSchemaOrg() {
  useHead({
    script: [{
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'MedicalClinic',
        name: 'Sakina Health Center',
        alternateName: 'সাকিনা হেলথ সেন্টার',
        url: 'https://sakinahealthcenter.com',
        telephone: '+8801973932390',
        email: site.email,
        foundingDate: '2020',
        medicalSpecialty: 'Urologic',
        sameAs: Object.values(site.social),
        department: branches.map((b) => ({ '@type': 'MedicalClinic', name: `Sakina Health Center, ${b.name}`, address: { '@type': 'PostalAddress', streetAddress: b.map, addressLocality: 'Dhaka', addressCountry: 'BD' } })),
      }),
    }],
  })
}
</script>

<template>
  <div>
    <HomeHero />
    <HomeStats />
    <HomeMethods />
    <HomeJourney />
    <HomeAges />
    <HomeWhy />
    <HomeGifts />
    <HomeDoctors />
    <HomeReels />
    <HomeReviews />
    <HomeBranches />
    <HomeFaqBook />
    <HomeBlog />
  </div>
</template>
