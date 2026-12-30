import { onBeforeUnmount, onMounted, readonly, ref } from 'vue'

const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)'

/**
 * Observa la entrada de un elemento en el viewport mediante `IntersectionObserver` para
 * disparar animaciones de revelado de forma eficiente y respetando `prefers-reduced-motion`.
 *
 * Por defecto se desconecta automáticamente tras revelarse una vez (`once: true`) para no
 * mantener cálculos activos durante el scroll.
 *
 * @param {import('vue').Ref<HTMLElement | null>} targetRef
 * @param {{
 *   threshold?: number,
 *   rootMargin?: string,
 *   once?: boolean,
 * }} [options]
 * @returns {{ isRevealed: import('vue').DeepReadonly<import('vue').Ref<boolean>> }}
 */
export function useScrollReveal(
  targetRef,
  { threshold = 0.14, rootMargin = '0px 0px -48px 0px', once = true } = {},
) {
  const isRevealed = ref(false)
  let observer = null

  function cleanup() {
    if (observer) {
      observer.disconnect()
      observer = null
    }
  }

  onMounted(() => {
    if (typeof window === 'undefined') {
      isRevealed.value = true
      return
    }

    const prefersReducedMotion = window.matchMedia?.(REDUCED_MOTION_QUERY).matches ?? false
    if (prefersReducedMotion || typeof IntersectionObserver === 'undefined' || !targetRef.value) {
      isRevealed.value = true
      return
    }

    observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0]
        if (!entry) return

        if (entry.isIntersecting) {
          isRevealed.value = true
          if (once) {
            cleanup()
          }
        } else if (!once) {
          isRevealed.value = false
        }
      },
      { threshold, rootMargin },
    )

    observer.observe(targetRef.value)
  })

  onBeforeUnmount(() => {
    cleanup()
  })

  return {
    isRevealed: readonly(isRevealed),
  }
}
