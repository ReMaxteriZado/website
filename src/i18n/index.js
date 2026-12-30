import { createI18n } from 'vue-i18n'
import es from '@/i18n/locales/es'
import en from '@/i18n/locales/en'

export const supportedLocales = ['es', 'en']
export const defaultLocale = 'es'

function detectInitialLocale() {
  if (typeof window === 'undefined') return defaultLocale
  const candidate = window.location.pathname.split('/')[1]
  return supportedLocales.includes(candidate) ? candidate : defaultLocale
}

const initialLocale = detectInitialLocale()

if (typeof document !== 'undefined') {
  document.documentElement.lang = initialLocale
}

const i18n = createI18n({
  legacy: false,
  locale: initialLocale,
  fallbackLocale: defaultLocale,
  messages: { es, en },
})

export default i18n
