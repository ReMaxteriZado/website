/**
 * Fuente única de verdad (SSOT) con los datos del autor, contacto y enlaces oficiales.
 * Consumida por la configuración SEO y los componentes de presentación (Hero, GitHub, Footer).
 */
export const PROFILE = Object.freeze({
  name: 'Alejandro Espino',
  firstName: 'Alejandro',
  lastName: 'Espino',
  alternateName: 'ReMaxteriZado',
  email: 'alejandroepx@gmail.com',
  whatsappUrl: 'https://wa.me/+34616974171',
  currentCompany: 'GESEIN',
  repositoryUrl: 'https://github.com/ReMaxteriZado/website',
  social: Object.freeze({
    linkedin: 'https://www.linkedin.com/in/aesppal/',
    github: 'https://github.com/ReMaxteriZado',
  }),
  knowsAbout: Object.freeze([
    'Frontend Development',
    'Vue 3',
    'JavaScript',
    'ES6+',
    'HTML5',
    'CSS3',
    'SASS',
    'SCSS',
    'Git',
    'Responsive Web Design',
    'Web Animations',
    'Agile',
    'Scrum',
  ]),
})
