import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  compatibilityDate: '2026-11-01',
  devtools: { enabled: false },
  modules: ['@nuxtjs/i18n'],
  css: ['~/assets/css/main.css'],

  // Bangla at /, English at /en/… — both are prerendered, with hreflang links between them.
  i18n: {
    locales: [
      { code: 'bn', language: 'bn-BD', name: 'বাংলা' },
      { code: 'en', language: 'en-US', name: 'English' },
    ],
    defaultLocale: 'bn',
    strategy: 'prefix_except_default',
    detectBrowserLanguage: false,
    baseUrl: 'https://sakinahealthcenter.com',
  },

  // Set NUXT_PUBLIC_API_BASE (e.g. https://api.sakinahealthcenter.com/api) when the Laravel API is live.
  // Until then the booking and consultation forms run in demo mode (see components/BookingWizard.vue).
  runtimeConfig: { public: { apiBase: '' } },

  vite: {
    plugins: [tailwindcss()],
    optimizeDeps: { include: ['gsap', 'gsap/ScrollTrigger', 'gsap/SplitText'] },
  },

  app: {
    head: {
      titleTemplate: '%s | Sakina Health Center',
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1, viewport-fit=cover' },
        { name: 'theme-color', content: '#038161' },
        { property: 'og:type', content: 'website' },
        { property: 'og:site_name', content: 'Sakina Health Center' },
        { property: 'og:image', content: '/images/banasree-03.webp' },
        { name: 'twitter:card', content: 'summary_large_image' },
      ],
      link: [
        { rel: 'icon', type: 'image/png', href: '/favicon.png' },
        { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
        { rel: 'preload', href: '/fonts/li-ador-noirrit-regular.woff2', as: 'font', type: 'font/woff2', crossorigin: '' },
        { rel: 'preload', href: '/fonts/li-ador-noirrit-bold.woff2', as: 'font', type: 'font/woff2', crossorigin: '' },
      ],
      script: [
        // Reveal styles only apply when JS runs, so the page is never blank without it.
        { innerHTML: "document.documentElement.classList.add('js')", tagPosition: 'head' },
      ],
    },
  },

  routeRules: {
    '/videos': { redirect: '/gallery' },
    '/en/videos': { redirect: '/en/gallery' },
  },

  nitro: {
    preset: 'static',
    prerender: { crawlLinks: true, routes: ['/', '/en', '/sitemap.xml'], autoSubfolderIndex: false },
  },
})
