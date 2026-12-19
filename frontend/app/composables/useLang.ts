// Bilingual helpers. The language comes from the URL (/ = Bangla, /en/… = English) via @nuxtjs/i18n.
export type Lang = 'bn' | 'en'
export type L = { bn: string; en: string }

export const useLang = () => {
  const { locale } = useI18n()
  return computed(() => locale.value as Lang)
}

const bnDigits = '০১২৩৪৫৬৭৮৯'
export const toBnDigits = (s: string | number) => String(s).replace(/\d/g, (d) => bnDigits[Number(d)]!)

/**
 * const t = useT()
 * t(item.title)              -> picks bn / en from an { bn, en } object
 * t('হোম', 'Home')           -> inline pair
 */
export const useT = () => {
  const lang = useLang()
  return (x: L | string, en?: string) => {
    if (typeof x === 'string') return lang.value === 'en' ? en ?? x : x
    return x[lang.value]
  }
}

/** n(10000) -> "১০,০০০" in Bangla, "10,000" in English */
export const useNum = () => {
  const lang = useLang()
  return (v: number | string) => {
    const s = typeof v === 'number' ? v.toLocaleString('en-US') : v
    return lang.value === 'bn' ? toBnDigits(s) : s
  }
}

export const useDate = () => {
  const lang = useLang()
  return (iso: string) =>
    new Date(iso).toLocaleDateString(lang.value === 'bn' ? 'bn-BD' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
}
