/**
 * Elimina la indentación común mínima de un bloque de código multilínea.
 *
 * @param {string} code
 * @returns {string}
 */
export function dedent(code) {
  const lines = code.replace(/^\n+|\n+$/g, '').split('\n')
  const nonEmpty = lines.filter((line) => line.trim().length > 0)
  if (nonEmpty.length === 0) return ''

  const minIndent = Math.min(...nonEmpty.map((line) => line.match(/^ */)[0].length))
  return lines.map((line) => line.slice(minIndent)).join('\n')
}

/**
 * Extrae el contenido interno de los bloques `<template>`, `<script>` o `<style>` de un SFC Vue.
 *
 * Restricción: asume etiquetas de nivel superior cerradas en su propia línea (`</tag>`),
 * formato estándar garantizado por Prettier en este repositorio. Si un componente contiene
 * múltiples bloques del mismo tipo, sus contenidos se concatenan separados por una línea en blanco.
 *
 * @param {string} source - Código fuente crudo del componente (importado con `?raw`).
 * @param {'template' | 'script' | 'style'} tag
 * @returns {string}
 */
export function extractSfcBlock(source, tag) {
  const normalized = source.replace(/\r\n/g, '\n')
  const regex = new RegExp(`^<${tag}(?:\\s[^>]*)?>\\n([\\s\\S]*?)\\n<\\/${tag}>\\s*$`, 'gm')
  const matches = [...normalized.matchAll(regex)]

  return matches.map((match) => dedent(match[1])).join('\n\n')
}

/**
 * Construye los paneles de código para la sección de GitHub a partir de un SFC crudo.
 *
 * @param {string} source
 * @param {Array<{ block: 'template' | 'script' | 'style', language: string, fullWidth?: boolean }>} blocks
 * @returns {Array<{ id: string, language: string, code: string, fullWidth: boolean }>}
 */
export function buildShowcasePanels(source, blocks) {
  return blocks
    .map(({ block, language, fullWidth = false }) => ({
      id: `${block}-${language}`,
      language,
      code: extractSfcBlock(source, block),
      fullWidth,
    }))
    .filter(({ code }) => code.length > 0)
}
