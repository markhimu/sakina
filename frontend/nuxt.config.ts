import tailwindcss from '@tailwindcss/vite'

const description =
  'সাকিনা হেলথ সেন্টার — বাংলাদেশের প্রথম শুধুমাত্র খৎনা সেবা প্রতিষ্ঠান। আলিসক্ল্যাম্প, জেডএসআর ও স্ট্যাপলার পদ্ধতিতে নিরাপদ, রক্তপাতহীন, সেলাইমুক্ত সুন্নাতে খৎনা। মিরপুর, শনির আখড়া ও বনশ্রী শাখা।'

export default defineNuxtConfig({
  compatibilityDate: '2026-11-01',
  devtools: { enabled: false },
  css: ['~/assets/css/main.css'],
  vite: {
    plugins: [tailwindcss()],
    optimizeDeps: { include: ['gsap', 'gsap/ScrollTrigger', 'gsap/SplitText'] },
  },
  app: {
    head: {
      htmlAttrs: { lang: 'bn' },
      title: 'নিরাপদ সুন্নাতে খৎনা',
      titleTemplate: '%s | Sakina Health Center',
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1, viewport-fit=cover' },
        { name: 'theme-color', content: '#038161' },
        { name: 'description', content: description },
        { property: 'og:type', content: 'website' },
        { property: 'og:site_name', content: 'Sakina Health Center' },
        { property: 'og:description', content: description },
        { property: 'og:image', content: '/images/father-lift.webp' },
        { name: 'twitter:card', content: 'summary_large_image' },
      ],
      link: [
        { rel: 'icon', type: 'image/png', href: '/favicon.png' },
        { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Outfit:wght@500;600;700;800&family=Noto+Sans+Bengali:wght@500;600;700;800&family=Hind+Siliguri:wght@400;500;600;700&display=swap',
        },
      ],
      script: [
        // Reveal styles only apply when JS runs, so the page is never blank without it.
        { innerHTML: "document.documentElement.classList.add('js')", tagPosition: 'head' },
      ],
    },
  },
  nitro: {
    preset: 'static',
    prerender: { crawlLinks: true, routes: ['/'], autoSubfolderIndex: false },
  },
})
