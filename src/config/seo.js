import { SITE_URL } from '@/config/env'
import { PROFILE } from '@/config/profile'

export { SITE_URL }

export const SITE_CONFIG = {
  siteUrl: SITE_URL,
  defaultLocale: 'es',
  supportedLocales: ['es', 'en'],
  ogImage: `${SITE_URL}/og-image.png`,
  person: {
    name: PROFILE.name,
    firstName: PROFILE.firstName,
    lastName: PROFILE.lastName,
    alternateName: PROFILE.alternateName,
    email: PROFILE.email,
    linkedin: PROFILE.social.linkedin,
    github: PROFILE.social.github,
    repository: PROFILE.repositoryUrl,
    currentCompany: PROFILE.currentCompany,
    knowsAbout: PROFILE.knowsAbout,
  },
}

export const SEO_BY_LOCALE = {
  es: {
    lang: 'es',
    inLanguage: 'es-ES',
    ogLocale: 'es_ES',
    ogLocaleAlternate: 'en_US',
    title: 'Alejandro Espino | Desarrollador Frontend Vue 3 y JavaScript',
    description:
      'Portfolio de Alejandro Espino (ReMaxteriZado), Desarrollador Frontend especializado en Vue 3, JavaScript, SASS, maquetación adaptable y animaciones web.',
    siteName: 'Alejandro Espino — Desarrollador Frontend',
    jobTitle: 'Desarrollador Frontend',
    personDescription:
      'Desarrollador Frontend con más de cinco años de experiencia en JavaScript y desarrollo web, especializado en Vue 3, SASS, CSS3, HTML5, maquetación adaptable y animaciones web interactivas.',
    repoName: 'Portfolio Web de Alejandro Espino (ReMaxteriZado)',
    repoDescription:
      'Código fuente del portfolio personal de Alejandro Espino desarrollado con Vue 3, Vite, JavaScript, SASS y animaciones interactivas.',
    components: [
      {
        name: 'HeroPaintableWords.vue',
        description:
          'Componente Vue 3 que renderiza la tipografía principal con Canvas y CSS clip-path permitiendo pintarla al pasar el ratón por encima.',
      },
      {
        name: 'HeroScrollIndicator.vue',
        description:
          'Indicador circular de desplazamiento en Vue 3 que rota dinámicamente y responde al scroll y a la interacción del usuario.',
      },
      {
        name: 'AppCustomCursor.vue',
        description:
          'Cursor personalizado en Vue 3 y SCSS que sigue el movimiento del ratón y se adapta a los elementos interactivos.',
      },
    ],
  },
  en: {
    lang: 'en',
    inLanguage: 'en-US',
    ogLocale: 'en_US',
    ogLocaleAlternate: 'es_ES',
    title: 'Alejandro Espino | Frontend Developer (Vue 3 & JavaScript)',
    description:
      'Portfolio of Alejandro Espino (ReMaxteriZado), Frontend Developer specializing in Vue 3, JavaScript, SASS, responsive layouts, and interactive web animations.',
    siteName: 'Alejandro Espino — Frontend Developer',
    jobTitle: 'Frontend Developer',
    personDescription:
      'Frontend Developer with over five years of experience in JavaScript and web development, specializing in Vue 3, SASS, CSS3, HTML5, responsive web layout, and interactive web animations.',
    repoName: 'Alejandro Espino (ReMaxteriZado) Web Portfolio',
    repoDescription:
      'Source code of Alejandro Espino personal portfolio built with Vue 3, Vite, JavaScript, SASS, and interactive web animations.',
    components: [
      {
        name: 'HeroPaintableWords.vue',
        description:
          'Vue 3 component rendering hero typography with HTML5 Canvas and CSS clip-path that users can paint on hover.',
      },
      {
        name: 'HeroScrollIndicator.vue',
        description:
          'Animated circular scroll indicator in Vue 3 that responds to scroll speed and pointer interaction.',
      },
      {
        name: 'AppCustomCursor.vue',
        description:
          'Custom cursor component in Vue 3 and SCSS that follows mouse movement and adapts to interactive elements.',
      },
    ],
  },
}

/**
 * Devuelve la URL canónica normalizada para un idioma soportado.
 *
 * @param {'es' | 'en'} [locale]
 * @returns {string}
 */
export function getCanonicalUrl(locale = SITE_CONFIG.defaultLocale) {
  const safeLocale = SITE_CONFIG.supportedLocales.includes(locale)
    ? locale
    : SITE_CONFIG.defaultLocale
  return `${SITE_CONFIG.siteUrl}/${safeLocale}/`
}

/**
 * Construye el grafo JSON-LD (Schema.org) para el idioma especificado.
 *
 * @param {'es' | 'en'} [locale]
 * @returns {Record<string, unknown>}
 */
export function buildStructuredData(locale = SITE_CONFIG.defaultLocale) {
  const safeLocale = SITE_CONFIG.supportedLocales.includes(locale)
    ? locale
    : SITE_CONFIG.defaultLocale
  const seo = SEO_BY_LOCALE[safeLocale]
  const canonicalUrl = getCanonicalUrl(safeLocale)
  const websiteId = `${SITE_CONFIG.siteUrl}/#website`
  const personId = `${SITE_CONFIG.siteUrl}/#person`
  const profilePageId = `${canonicalUrl}#profilepage`
  const repoId = `${SITE_CONFIG.siteUrl}/#portfolio-source`

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': websiteId,
        url: `${SITE_CONFIG.siteUrl}/`,
        name: seo.siteName,
        alternateName: SITE_CONFIG.person.alternateName,
        inLanguage: ['es-ES', 'en-US'],
        publisher: {
          '@id': personId,
        },
      },
      {
        '@type': 'ProfilePage',
        '@id': profilePageId,
        url: canonicalUrl,
        name: seo.title,
        description: seo.description,
        inLanguage: seo.inLanguage,
        isPartOf: {
          '@id': websiteId,
        },
        mainEntity: {
          '@id': personId,
        },
        about: {
          '@id': personId,
        },
      },
      {
        '@type': 'Person',
        '@id': personId,
        name: SITE_CONFIG.person.name,
        alternateName: SITE_CONFIG.person.alternateName,
        jobTitle: seo.jobTitle,
        description: seo.personDescription,
        url: canonicalUrl,
        email: `mailto:${SITE_CONFIG.person.email}`,
        sameAs: [SITE_CONFIG.person.linkedin, SITE_CONFIG.person.github],
        knowsAbout: SITE_CONFIG.person.knowsAbout,
        knowsLanguage: ['es', 'en'],
        worksFor: {
          '@type': 'Organization',
          name: SITE_CONFIG.person.currentCompany,
        },
      },
      {
        '@type': 'SoftwareSourceCode',
        '@id': repoId,
        name: seo.repoName,
        description: seo.repoDescription,
        url: canonicalUrl,
        codeRepository: SITE_CONFIG.person.repository,
        programmingLanguage: ['JavaScript', 'Vue', 'HTML5', 'CSS3', 'SCSS'],
        inLanguage: seo.inLanguage,
        author: {
          '@id': personId,
        },
        hasPart: seo.components.map((component) => ({
          '@type': 'SoftwareSourceCode',
          name: component.name,
          description: component.description,
          codeRepository: SITE_CONFIG.person.repository,
          programmingLanguage: ['Vue', 'JavaScript', 'SCSS', 'HTML5'],
          author: {
            '@id': personId,
          },
        })),
      },
    ],
  }
}
