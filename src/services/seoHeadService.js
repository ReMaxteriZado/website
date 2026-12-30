import {
  buildStructuredData,
  getCanonicalUrl,
  SEO_BY_LOCALE,
  SITE_CONFIG,
} from '@/config/seo'

/**
 * Actualiza en sitio una etiqueta `<meta>` existente en `<head>` o la crea si falta.
 * Modificar el nodo existente evita duplicar etiquetas respecto a las estáticas de `index.html`.
 */
function upsertMeta(selector, attributes) {
  let element = document.head.querySelector(selector)
  if (!element) {
    element = document.createElement('meta')
    document.head.appendChild(element)
  }
  Object.entries(attributes).forEach(([key, value]) => {
    element.setAttribute(key, value)
  })
}

function upsertLink(selector, attributes) {
  let element = document.head.querySelector(selector)
  if (!element) {
    element = document.createElement('link')
    document.head.appendChild(element)
  }
  Object.entries(attributes).forEach(([key, value]) => {
    element.setAttribute(key, value)
  })
}

function upsertJsonLd(data) {
  const id = 'seo-structured-data'
  let script = document.getElementById(id)
  if (!script) {
    script = document.createElement('script')
    script.id = id
    script.type = 'application/ld+json'
    document.head.appendChild(script)
  }
  script.textContent = JSON.stringify(data)
}

/**
 * Actualiza los metadatos del documento (`<title>`, `<html lang>`, meta SEO, Open Graph,
 * Twitter Cards, canonical/hreflang y JSON-LD) para el idioma activo.
 *
 * @param {'es' | 'en'} [locale] - Idioma objetivo. Si no es válido, usa el idioma por defecto.
 */
export function applySeoForLocale(locale = SITE_CONFIG.defaultLocale) {
  const safeLocale = SITE_CONFIG.supportedLocales.includes(locale)
    ? locale
    : SITE_CONFIG.defaultLocale
  const seo = SEO_BY_LOCALE[safeLocale]
  const canonicalUrl = getCanonicalUrl(safeLocale)

  document.documentElement.lang = seo.lang
  document.title = seo.title

  // Standard meta
  upsertMeta('meta[name="description"]', { name: 'description', content: seo.description })
  upsertMeta('meta[name="robots"]', {
    name: 'robots',
    content: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
  })
  upsertMeta('meta[name="author"]', { name: 'author', content: SITE_CONFIG.person.name })

  // Canonical & hreflang
  upsertLink('link[rel="canonical"]', { rel: 'canonical', href: canonicalUrl })
  upsertLink('link[rel="alternate"][hreflang="es"]', {
    rel: 'alternate',
    hreflang: 'es',
    href: getCanonicalUrl('es'),
  })
  upsertLink('link[rel="alternate"][hreflang="en"]', {
    rel: 'alternate',
    hreflang: 'en',
    href: getCanonicalUrl('en'),
  })
  upsertLink('link[rel="alternate"][hreflang="x-default"]', {
    rel: 'alternate',
    hreflang: 'x-default',
    href: getCanonicalUrl(SITE_CONFIG.defaultLocale),
  })

  // Open Graph
  upsertMeta('meta[property="og:type"]', { property: 'og:type', content: 'profile' })
  upsertMeta('meta[property="og:site_name"]', { property: 'og:site_name', content: seo.siteName })
  upsertMeta('meta[property="og:title"]', { property: 'og:title', content: seo.title })
  upsertMeta('meta[property="og:description"]', {
    property: 'og:description',
    content: seo.description,
  })
  upsertMeta('meta[property="og:url"]', { property: 'og:url', content: canonicalUrl })
  upsertMeta('meta[property="og:locale"]', { property: 'og:locale', content: seo.ogLocale })
  upsertMeta('meta[property="og:locale:alternate"]', {
    property: 'og:locale:alternate',
    content: seo.ogLocaleAlternate,
  })
  upsertMeta('meta[property="og:image"]', { property: 'og:image', content: SITE_CONFIG.ogImage })
  upsertMeta('meta[property="profile:first_name"]', {
    property: 'profile:first_name',
    content: SITE_CONFIG.person.firstName,
  })
  upsertMeta('meta[property="profile:last_name"]', {
    property: 'profile:last_name',
    content: SITE_CONFIG.person.lastName,
  })
  upsertMeta('meta[property="profile:username"]', {
    property: 'profile:username',
    content: SITE_CONFIG.person.alternateName,
  })

  // Twitter Cards
  upsertMeta('meta[name="twitter:card"]', { name: 'twitter:card', content: 'summary_large_image' })
  upsertMeta('meta[name="twitter:title"]', { name: 'twitter:title', content: seo.title })
  upsertMeta('meta[name="twitter:description"]', {
    name: 'twitter:description',
    content: seo.description,
  })
  upsertMeta('meta[name="twitter:image"]', { name: 'twitter:image', content: SITE_CONFIG.ogImage })

  // Structured Data (JSON-LD)
  upsertJsonLd(buildStructuredData(safeLocale))
}
