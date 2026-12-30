const rawSiteUrl = (import.meta.env.VITE_SITE_URL || 'https://www.remaxterizado.es').trim()

/**
 * URL base canónica del sitio sin barra final (ej. `https://www.remaxterizado.es`).
 */
export const SITE_URL = rawSiteUrl.replace(/\/+$/, '')
