/**
 * Resolución estática de activos mediante `import.meta.glob` (eager).
 *
 * Se prefiere frente a `new URL('../../../assets/...', import.meta.url)` porque no depende
 * de la profundidad relativa del componente consumidor y garantiza que Vite incluya todas
 * las imágenes en el bundle de producción con hash de caché.
 */
const skillIcons = import.meta.glob('@/assets/images/skills/*.png', {
  eager: true,
  import: 'default',
})

const skillCroppedIcons = import.meta.glob('@/assets/images/skills/cropped/*.png', {
  eager: true,
  import: 'default',
})

const companyLogos = import.meta.glob('@/assets/images/companies/*.png', {
  eager: true,
  import: 'default',
})

function findAssetByFilename(assetMap, filename) {
  const suffix = `/${filename}`
  const match = Object.entries(assetMap).find(([path]) => path.endsWith(suffix))
  return match ? match[1] : ''
}

/**
 * Resuelve la URL empaquetada por Vite de un icono de habilidad.
 *
 * @param {string} filename - Nombre del archivo (ej. `'vue.png'`).
 * @param {{ cropped?: boolean }} [options]
 * @returns {string}
 */
export function getSkillIconUrl(filename, { cropped = false } = {}) {
  if (cropped) {
    const croppedUrl = findAssetByFilename(skillCroppedIcons, filename)
    if (croppedUrl) return croppedUrl
  }
  return findAssetByFilename(skillIcons, filename)
}

/**
 * Resuelve la URL empaquetada por Vite de un logotipo de empresa.
 *
 * @param {string} filename - Nombre del archivo (ej. `'gesein.png'`).
 * @returns {string}
 */
export function getCompanyLogoUrl(filename) {
  return findAssetByFilename(companyLogos, filename)
}
