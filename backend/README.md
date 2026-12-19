# Sakina Health Center — backend (planned)

Laravel API, to be built after the front-end design is approved. The Nuxt front end (`../frontend`) already posts to it once
`NUXT_PUBLIC_API_BASE` is set (e.g. `https://api.sakinahealthcenter.com/api`); until then the forms run in demo mode.

## Endpoints the front end calls

### `POST /appointments`
Appointment **request** (not yet confirmed). JSON body:

| field | type | notes |
|---|---|---|
| `branch` | `mirpur` \| `shonir-akhra` \| `banasree` | required |
| `doctor` | doctor slug or `any` | |
| `method` | `alisklamp` \| `zsr` \| `stapler` \| `null` | `null` = doctor will advise |
| `date` | `YYYY-MM-DD` | within the next 14 days |
| `time` | `HH:MM` | 11:00–18:30, 30-minute slots |
| `child_name`, `guardian_name` | string | required |
| `mobile` | string | Bangladeshi mobile, digits only (`01XXXXXXXXX`) |
| `age`, `weight`, `note` | string | `age` required |
| `locale` | `bn` \| `en` | language of the visitor |
| `source` | `website` | |

Response: `{ "reference": "SKN-261219-AB12" }` (the front end shows it to the visitor).
Status flow for the CRM: `requested → called → confirmed` (send SMS/WhatsApp on `confirmed`) `→ completed`, with day-3/7/10 follow-up tasks.

### `POST /consultations`
`{ kind: "consult" | "contact", name, mobile, child_age, call_time: "morning" | "afternoon" | "evening" | "", message, locale, source }`
→ `{ "reference": "SKC-…" }`.

### Content (CMS, later)
`GET /branches`, `/doctors`, `/posts`, `/faqs`, `/videos` to replace the files in `frontend/app/data/`.

## Must-haves server-side
Validation mirroring the front end, rate limiting per IP and per mobile number, honeypot field `website` must be empty,
CORS for the site’s domain, HTTPS, audit log. CMS needs draft saving, version history and publishing control (client brief).

Later phases from the requirements PDF (CRM, appointment calendar, patient records, follow-ups, WhatsApp/SMS, inventory,
accounts) are separate from this website.
