/**
 * Invariante de glifos del titular interactivo `HeroPaintableWords.vue`.
 *
 * IMPORTANTE: Las palabras configuradas en `i18n` bajo `header.words` solo pueden contener
 * letras presentes en este mapa (actualmente las de "FRONTEND DEVELOPER"), ya que cada letra
 * requiere su ancho exacto y su `clip-path: path(...)` SVG correspondiente en CSS.
 */
export const HERO_LETTER_WIDTHS = Object.freeze({
  F: 93,
  R: 110,
  O: 128.001,
  N: 116,
  T: 118,
  E: 94,
  D: 112,
  V: 130,
  L: 92,
  P: 106,
})

export const SUPPORTED_HERO_LETTERS = new Set(Object.keys(HERO_LETTER_WIDTHS))

/**
 * Devuelve el ancho de canvas definido para un carácter del titular Hero.
 * En modo desarrollo advierte si se solicita una letra sin glifo registrado.
 *
 * @param {string} letter
 * @returns {number}
 */
export function getHeroLetterWidth(letter) {
  if (import.meta.env.DEV && !SUPPORTED_HERO_LETTERS.has(letter)) {
    console.warn(
      `[HeroPaintableWords] Letra "${letter}" sin glifo SVG definido en src/data/heroGlyphs.js.`,
    )
  }
  return HERO_LETTER_WIDTHS[letter] ?? 0
}
