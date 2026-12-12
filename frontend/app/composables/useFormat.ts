// Numbers and dates are shown with English digits, as is usual on Bangla-English websites.

/** n(7000) -> "7,000" */
export const useNum = () => (v: number | string) => (typeof v === 'number' ? v.toLocaleString('en-US') : v)

/** d('2026-09-14') -> "14 September 2026" */
export const useDate = () => (iso: string) => new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
