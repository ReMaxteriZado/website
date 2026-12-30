/**
 * Utilidades puras de cálculo temporal para la línea de experiencia y la vista detallada.
 */

/**
 * Calcula los límites de la línea temporal desde `startYear` hasta el mes actual.
 *
 * Se incluye `referenceDate.getMonth()` en `totalSteps` para que los meses del año en curso
 * se distribuyan proporcionalmente en lugar de colapsarse todos en el extremo del 100 %.
 *
 * @param {number} startYear - Año inicial de la trayectoria (ej. `2020`).
 * @param {Date} [referenceDate=new Date()] - Fecha de referencia.
 * @returns {{ startYear: number, endYear: number, totalSteps: number }}
 */
export function getTimelineBounds(startYear, referenceDate = new Date()) {
  const endYear = Math.max(referenceDate.getFullYear(), startYear + 1)
  const totalSteps = (endYear - startYear) * 12 + referenceDate.getMonth()
  return {
    startYear,
    endYear,
    totalSteps: Math.max(12, totalSteps),
  }
}

/**
 * Convierte una fecha ISO (`YYYY-MM` o `YYYY-MM-DD`) en un porcentaje `0..100`
 * dentro de los límites de la línea temporal.
 *
 * @param {string} dateStr
 * @param {{ startYear: number, totalSteps: number }} bounds
 * @returns {number}
 */
export function getDatePercent(dateStr, bounds) {
  const [year, month] = dateStr.split('-').map(Number)
  const monthsFromStart = (year - bounds.startYear) * 12 + ((month || 1) - 1)
  const clamped = Math.max(0, Math.min(bounds.totalSteps, monthsFromStart))
  return (clamped / bounds.totalSteps) * 100
}

/**
 * Formatea el rango de años de una experiencia (ej. `2020 – 2022` o `2023 – Hoy`).
 *
 * @param {{ startDate: string, endDate?: string | null, isPresent?: boolean }} experience
 * @param {string} presentLabel - Etiqueta localizada para la fecha actual.
 * @returns {string}
 */
export function formatYearRange(experience, presentLabel) {
  const [expStartYear] = experience.startDate.split('-')
  if (experience.isPresent) {
    return `${expStartYear} \u2013 ${presentLabel}`
  }
  const [expEndYear] = (experience.endDate || '').split('-')
  return `${expStartYear} \u2013 ${expEndYear}`
}

/**
 * Calcula la duración inclusiva en años y meses entre dos fechas `YYYY-MM-DD`.
 *
 * @param {string} startDate
 * @param {string | null | undefined} endDate
 * @param {boolean} isPresent
 * @param {Date} [referenceDate=new Date()]
 * @returns {{ years: number, months: number } | null}
 */
export function calculateDurationParts(startDate, endDate, isPresent, referenceDate = new Date()) {
  if (!startDate) return null

  const [startYear, startMonth] = startDate.split('-').map(Number)
  if (!Number.isFinite(startYear) || !Number.isFinite(startMonth)) return null

  let endYear
  let endMonth

  if (isPresent) {
    endYear = referenceDate.getFullYear()
    endMonth = referenceDate.getMonth() + 1
  } else if (endDate) {
    ;[endYear, endMonth] = endDate.split('-').map(Number)
  } else {
    return null
  }

  if (!Number.isFinite(endYear) || !Number.isFinite(endMonth)) return null

  // Duración inclusiva (+1 mes): ej. de marzo a abril del mismo año cuenta como 2 meses
  const totalMonths = Math.max(1, (endYear - startYear) * 12 + (endMonth - startMonth) + 1)
  return {
    years: Math.floor(totalMonths / 12),
    months: totalMonths % 12,
  }
}
