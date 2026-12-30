import { computed, readonly, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { SKILLS } from '@/data/skills'
import { EXPERIENCES } from '@/data/experiences'
import { getCompanyLogoUrl, getSkillIconUrl } from '@/utils/assetUrl'

// Estado singleton a nivel de módulo: compartido entre `DetailModal` y las secciones que lo abren
// sin necesidad de introducir una librería de store externa para dos valores primitivos.
const activeSection = ref(null)
const currentIndex = ref(0)

/**
 * @typedef {Object} DetailItem
 * @property {string} id - Identificador estable del elemento.
 * @property {string} label - Título principal (tecnología o empresa).
 * @property {string} description - Descripción completa localizada.
 * @property {string} imageUrl - URL resuelta del logotipo/icono.
 * @property {string} [subtitle] - Rol profesional (solo en `experience`).
 * @property {string} [startDate] - Fecha inicio ISO `YYYY-MM-DD` (solo en `experience`).
 * @property {string} [endDate] - Fecha fin ISO o etiqueta localizada de actualidad (solo en `experience`).
 * @property {boolean} [isPresent] - Indica si es el empleo actual (solo en `experience`).
 */

/**
 * Estado reactivo compartido del modal de vista detallada (`knowledge` o `experience`).
 *
 * Guarda únicamente la sección activa y el índice actual, derivando los textos traducidos
 * y URLs de imágenes mediante `computed`. Así el contenido abierto se actualiza de forma
 * automática si cambia el idioma de la ruta y se evita almacenar funciones o snapshots estáticos.
 *
 * @example
 * const { openSection } = useDetailModal()
 * openSection('knowledge', 0)
 */
export function useDetailModal() {
  const { t } = useI18n()

  const isOpen = computed(() => activeSection.value !== null)
  const isExperience = computed(() => activeSection.value === 'experience')

  const sectionTitle = computed(() => {
    if (activeSection.value === 'knowledge') return t('home.knowledgeTitle')
    if (activeSection.value === 'experience') return t('home.experienceTitle')
    return ''
  })

  const items = computed(() => {
    if (activeSection.value === 'knowledge') {
      return SKILLS.map((skill) => ({
        id: skill.key,
        label: skill.label,
        description: t(`skills.${skill.key}`),
        imageUrl: getSkillIconUrl(skill.image, { cropped: true }),
      }))
    }

    if (activeSection.value === 'experience') {
      return EXPERIENCES.map((exp) => ({
        id: exp.id,
        label: exp.company,
        subtitle: t(`experience.${exp.id}.role`),
        startDate: exp.startDate,
        endDate: exp.isPresent ? t('experience.present') : exp.endDate,
        isPresent: exp.isPresent,
        description: t(`experience.${exp.id}.description`),
        imageUrl: getCompanyLogoUrl(exp.image),
      }))
    }

    return []
  })

  const totalItems = computed(() => items.value.length)
  const currentItem = computed(() => items.value[currentIndex.value] ?? null)

  const nextIndex = computed(() => {
    if (totalItems.value <= 1) return 0
    return (currentIndex.value + 1) % totalItems.value
  })

  const nextItem = computed(() => {
    if (totalItems.value <= 1) return null
    return items.value[nextIndex.value] ?? null
  })

  /**
   * Abre el modal en una sección e índice concretos.
   *
   * @param {'knowledge' | 'experience'} section
   * @param {number} [index=0]
   */
  function openSection(section, index = 0) {
    activeSection.value = section
    const listLength = section === 'knowledge' ? SKILLS.length : EXPERIENCES.length
    currentIndex.value = listLength > 0 ? ((index % listLength) + listLength) % listLength : 0
  }

  function close() {
    activeSection.value = null
  }

  function goToIndex(index) {
    const total = items.value.length
    if (total === 0) return
    currentIndex.value = ((index % total) + total) % total
  }

  function next() {
    if (totalItems.value <= 1) return
    goToIndex(currentIndex.value + 1)
  }

  function prev() {
    if (totalItems.value <= 1) return
    goToIndex(currentIndex.value - 1)
  }

  return {
    isOpen,
    isExperience,
    section: readonly(activeSection),
    currentIndex: readonly(currentIndex),
    sectionTitle,
    items,
    totalItems,
    currentItem,
    nextItem,
    openSection,
    close,
    goToIndex,
    next,
    prev,
  }
}
