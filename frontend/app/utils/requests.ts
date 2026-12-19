// Appointment / consultation submission.
// With runtimeConfig.public.apiBase set (NUXT_PUBLIC_API_BASE), requests POST to the Laravel API:
//   POST {apiBase}/appointments    POST {apiBase}/consultations
// Without it the site runs in demo mode: the request is kept in this browser (localStorage) and the visitor gets a
// reference number plus a WhatsApp hand-off, so the flow can be reviewed before the backend exists.

export type RequestKind = 'appointments' | 'consultations'
export type SubmitResult = { id: string; demo: boolean }

export const bdMobile = /^(?:\+?88)?01[3-9]\d{8}$/
export const normaliseDigits = (s: string) => s.replace(/[০-৯]/g, (d) => String('০১২৩৪৫৬৭৮৯'.indexOf(d))).replace(/[\s-]/g, '')

export const whatsappLink = (number: string, lines: (string | false | undefined | null)[]) =>
  `https://wa.me/${number}?text=${encodeURIComponent(lines.filter(Boolean).join('\n'))}`

const makeId = (prefix: string) => {
  const d = new Date()
  const ymd = `${String(d.getFullYear()).slice(2)}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}`
  return `${prefix}-${ymd}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`
}

/** Simple client-side throttle: at most `max` submissions per `minutes` per browser. The API must enforce its own limits. */
export const tooMany = (kind: RequestKind, max = 3, minutes = 10) => {
  try {
    const key = `sakina-${kind}-times`
    const now = Date.now()
    const times = (JSON.parse(localStorage.getItem(key) || '[]') as number[]).filter((x) => now - x < minutes * 60_000)
    if (times.length >= max) return true
    localStorage.setItem(key, JSON.stringify([...times, now]))
    return false
  } catch { return false }
}

export async function submitRequest(kind: RequestKind, payload: Record<string, unknown>): Promise<SubmitResult> {
  const { public: { apiBase } } = useRuntimeConfig()
  if (apiBase) {
    const res = await $fetch<{ id?: string; reference?: string }>(`${String(apiBase).replace(/\/$/, '')}/${kind}`, { method: 'POST', body: payload })
    return { id: res.reference ?? res.id ?? makeId(kind === 'appointments' ? 'SKN' : 'SKC'), demo: false }
  }
  const id = makeId(kind === 'appointments' ? 'SKN' : 'SKC')
  try {
    const key = `sakina-${kind}`
    const list = JSON.parse(localStorage.getItem(key) || '[]')
    list.push({ id, at: new Date().toISOString(), ...payload })
    localStorage.setItem(key, JSON.stringify(list.slice(-20)))
  } catch { /* storage may be blocked; the reference is still shown */ }
  await new Promise((r) => setTimeout(r, 700))
  return { id, demo: true }
}
