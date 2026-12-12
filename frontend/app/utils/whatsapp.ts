// Until the Laravel API exists, forms hand the request to WhatsApp with the details filled in.
// Later: POST to /api/appointments and /api/consultations (see ../../backend/README.md).
export const whatsappLink = (number: string, lines: (string | false | undefined)[]) =>
  `https://wa.me/${number}?text=${encodeURIComponent(lines.filter(Boolean).join('\n'))}`

export const bdMobile = /^(?:\+?88)?01[3-9]\d{8}$/
export const normaliseDigits = (s: string) => s.replace(/[০-৯]/g, (d) => String('০১২৩৪৫৬৭৮৯'.indexOf(d))).replace(/[\s-]/g, '')
