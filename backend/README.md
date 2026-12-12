# Sakina Health Center — backend (planned)

Laravel, to be built after the front-end design is approved. PHP/Composer are not installed on this machine yet.

The Nuxt front end (`../frontend`) currently hands form data to WhatsApp. When the API is ready, swap `window.open(whatsappLink(...))` in `BookingForm.vue` and `ConsultForm.vue` for these calls:

| Method | Endpoint | Body |
|---|---|---|
| POST | `/api/appointments` | child, guardian, mobile, age, weight, dob, branch, method, date, note |
| POST | `/api/consultations` | name, mobile, age, time, question, kind (`consult` \| `contact`) |
| GET | `/api/branches`, `/api/doctors`, `/api/posts`, `/api/reviews`, `/api/videos` | CMS content (replaces `app/data/site.ts`) |

Later phases from the requirements PDF (CRM, appointments calendar, patient records, day 3/7/10 follow-ups, WhatsApp/SMS, inventory, accounts) are out of scope for this front end.
