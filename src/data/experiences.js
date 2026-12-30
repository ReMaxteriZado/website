/**
 * Año de inicio de la trayectoria profesional para la escala de la línea temporal.
 */
export const EXPERIENCE_START_YEAR = 2020

/**
 * Catálogo declarativo de experiencia profesional mostrado en `ExperienceSection` y `DetailModal`.
 */
export const EXPERIENCES = Object.freeze([
  {
    id: 'tcatik',
    company: 'TCA-TIK',
    startDate: '2020-03-01',
    endDate: '2022-04-30',
    isPresent: false,
    image: 'tcatik.png',
  },
  {
    id: 'occam',
    company: 'OCCAM AGENCIA DIGITAL',
    startDate: '2022-04-01',
    endDate: '2023-11-30',
    isPresent: false,
    image: 'occam.png',
  },
  {
    id: 'gesein',
    company: 'GESEIN',
    startDate: '2023-12-01',
    endDate: null,
    isPresent: true,
    image: 'gesein.png',
  },
])
