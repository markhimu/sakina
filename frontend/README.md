# Sakina Health Center — website front end

Nuxt 4 + Tailwind CSS 4 + GSAP + @nuxtjs/i18n. Bilingual: Bangla at `/`, English at `/en/…`, with hreflang,
canonical links and an XML sitemap for both. Static build (`nuxt generate`); the Laravel API comes later
(`../backend/README.md`). Page list and sections for the client: `../docs/sitemap-ia.md`.

```bash
npm install
npm run dev        # http://localhost:3000
npm run generate   # static site in .output/public (deployed by Cloudflare via ../wrangler.jsonc)
npm run images     # rebuild public/images from raw/, raw/client, raw/branches and ../_logo
```

## Where things live

| What | Where |
|---|---|
| Contacts, menu, branches, doctors, videos, FAQ | `app/data/site.ts` |
| Methods, preparation, what is included, recovery | `app/data/methods.ts` |
| About / Why Sakina (story, mission, pillars, child model, humanitarian, worries) | `app/data/about.ts` |
| Blog posts, categories, authors | `app/data/posts.ts` |
| Language helpers `useT`, `useNum`, `useDate` | `app/composables/useLang.ts` |
| Animation directives (`v-reveal`, `v-split`, `v-parallax`, `v-draw`, `v-magnetic`, `v-tilt`…) | `app/plugins/motion.ts` |
| Form submission, validation helpers, spam throttle | `app/utils/requests.ts` |

All content is `{ bn, en }`; page-only strings use `t('বাংলা', 'English')`. Internal links use `<NuxtLinkLocale>` so they stay in the current language.

## Design system (client direction, Dec 2026)

- White interface; focus colour Deep Teal `#038161`, second colour Fresh Green `#57bb6f`, text near-black green `#14231f`; footer `#038161`.
- Fonts: **Li Ador Noirrit** for Bangla (self-hosted woff2 in `public/fonts`, subset to Bengali + Latin) and **Arial** for English (system font, not bundled).
- Logo: the stacked version (`public/images/logo-stack-*.png`).
- Photos: the clinic's own branch photos (`raw/branches`, deduplicated from `../revision`, lightly enhanced by the image script), doctors and reel thumbnails (`raw/client`), client-supplied photos (`../1.jfif` … `../4.png`), plus a few Unsplash photos of South Asian families (`raw/`).

## Forms

`BookingWizard.vue` (4 steps: branch & doctor → date & time → child’s details → review) and `ConsultForm.vue` POST to
`NUXT_PUBLIC_API_BASE` + `/appointments` or `/consultations`. Without that variable they run in **demo mode**: the request gets a
reference number, is stored in the browser (localStorage) and the visitor can also send it on WhatsApp. Spam protection on the
client: hidden honeypot field, minimum fill time, 3 requests per 10 minutes per browser. The API must validate and rate-limit too.

## CONFIRM with the client

1. **Li Ador Noirrit web-font permission**: Lipighor’s licence allows web use only with permission by email (admin@lipighor.com). The footer credit “Web font: lipighor.com” was removed at the client’s request (2026-12-19). Lipighor’s licence (clause 6) requires that backlink for web-font use, so when emailing for permission ask them to waive it, or add the credit back.
2. **Doctors**: degrees, institutions, experience and day-by-day branch schedules (profiles show “being updated”); Arafat’s full name and photo.
3. **Branches outside Dhaka**: the brief asks to include them, but none were listed.
4. **Real reviews**: no review text was supplied, so sample reviews were removed; the page shows real video testimonials and links to Google/Facebook. Supply the Google Business Profile review link and any approved quotes.
5. **Age-based statistics**: the brief asks for figures from the real database; the old 3,500 / 2,500 / 1,000 split was removed until real numbers arrive.
6. **Discounts and gifts**: wording follows the clinic’s article (“special financial support”, gifts “at various times”) and the FAQ deck (membership card at least Tk 500 off). Confirm before launch.
7. **Email**: `info@sakinahealthcenter.com` (business card) vs `sakinahealthcenter@gmail.com` (old site).
8. **Prices / packages**: not published; pages say “call the hotline”.
9. **Blog**: medical-review name (“Sakina medical team” for now); posts are built only from the clinic’s approved text.
10. **More videos**: Doctor Talks and Aftercare categories have no reels yet.
11. **Privacy / Terms**: drafts for legal review.

Out of scope for this front end (backend/CMS phase): CMS drafts & version history, uptime monitoring, Figma files, CRM/ERP.
