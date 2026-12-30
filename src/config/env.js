const rawSiteUrl = (import.meta.env.VITE_SITE_URL || 'https://www.remaxterizado.es').trim()

export const SITE_URL = rawSiteUrl.replace(/\/+$/, '')

export const ENV = Object.freeze({
  siteUrl: SITE_URL,
  apiKey: (import.meta.env.VITE_API_KEY || '').trim(),
  mode: import.meta.env.MODE,
  isDev: import.meta.env.DEV,
  isProd: import.meta.env.PROD,
})

export function getEnv(key, fallback = '') {
  const value = import.meta.env[key]
  return typeof value === 'string' && value.trim() !== '' ? value.trim() : fallback
}
