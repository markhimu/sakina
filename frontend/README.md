# Sakina Health Center — website front end

Nuxt 4 + Tailwind CSS 4 + GSAP. One language: Bangla with English terms mixed in (like promisehealthcenter.com). Static build; the Laravel API comes later (see `../backend/README.md`).

```bash
npm install
npm run dev        # http://localhost:3000
npm run generate   # static site in .output/public
npm run images     # rebuild public/images from raw/ (and the logo from ../_logo)
```

## Pages (15 from the requirements PDF)

| Route | Page |
|---|---|
| `/` | Home |
| `/about` | About us (story, mission, vision) |
| `/why-sakina` | Why choose Sakina (reasons, device vs conventional table, care journey, FAQ) |
| `/services`, `/services/[alisklamp\|zsr\|stapler]` | Our services: the three methods |
| `/doctors`, `/doctors/[slug]` | Doctors and doctor profiles |
| `/branches` | Branches and locations (maps load on tap) |
| `/reviews` | Patient reviews and testimonials |
| `/videos` | Video gallery (the clinic's real reels) |
| `/blog`, `/blog/[slug]` | Blog and child care tips |
| `/book` | Book appointment |
| `/free-consultation` | Free consultation |
| `/contact` | Contact us |
| `/privacy`, `/terms` | Privacy policy, Terms & conditions |
| any other URL | 404 page (`app/error.vue`) |

## Where things live

- **All copy**: `app/data/site.ts` (shared content); page-only text is written directly in each page. Numbers use English digits (`useNum`, `useDate` in `app/composables/useFormat.ts`).
- **Fonts**: headings Outfit (English words) + Noto Sans Bengali (Bangla, clear ৎ and conjuncts); body Hind Siliguri.
- **Animation**: `app/plugins/motion.ts` directives: `v-reveal`, `v-split`, `v-parallax`, `v-drift`, `v-grow`, `v-draw`, `v-magnetic`, `v-tilt`. Bigger set pieces are in `app/components/home/` (hero timeline, pinned horizontal methods, scroll-drawn care journey, card-stack reviews, rolling bicycle). Page changes use a curved teal wipe (`app.vue`); first visit shows a logo intro (`SitePreloader.vue`). Everything respects `prefers-reduced-motion`.
- **Forms**: `BookingForm.vue`, `ConsultForm.vue` validate, then open WhatsApp with the details filled in. Replace with `POST /api/...` when the backend exists.
- **Images**: `raw/` = Unsplash stock (free licence), South Asian families and children only; `raw/client/` = the clinic's own photos (doctors, reel thumbnails, blog art) from sakinahealthcenter.com. `<Pic>` serves the webp pair with real dimensions from `app/data/images.json`.

## CONFIRM with the client

1. **Mirpur address**: the website says House 334/335, Road 1, Section 7, Cholontika Mor (Moto GP building); the business card in the brand guideline says Road 03, House 59/60, Block A, near Mirpur-10 metro, Mirpur-6. The site uses the website version.
2. **Email**: business card `info@sakinahealthcenter.com` (used) vs current site `sakinahealthcenter@gmail.com`.
3. **Doctors**: degrees, titles and which branches each doctor works at. Bios are drafts.
4. **Opening hours** per branch (pages say "call for opening hours").
5. **Prices**: publish packages or keep "call for price"?
6. **Reviews** on `/reviews` and the home page are **samples** (marked "নমুনা / Sample"). Replace with real Google/Facebook reviews and remove the badge in `ReviewCard.vue`.
7. **Blog posts** are short drafts written for the design; the clinic should review medical wording.
8. **Privacy / Terms** are drafts for legal review.
9. The brand guideline's mission mentions hijama and ruqyah. The site covers circumcision only, as on the current website. Add those services?
