import { nextTick, onBeforeUnmount, watch } from 'vue'

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(', ')

/**
 * Gestiona la accesibilidad de teclado en diálogos modales:
 * - Guarda el elemento activo al abrir y devuelve el foco al cerrar.
 * - Mueve el foco inicial dentro del diálogo.
 * - Mantiene `Tab` / `Shift+Tab` atrapados dentro del contenedor.
 * - Delega `Escape`, `ArrowLeft` y `ArrowRight` en callbacks opcionales.
 *
 * @param {{
 *   containerRef: import('vue').Ref<HTMLElement | null>,
 *   isActive: import('vue').Ref<boolean>,
 *   onEscape?: () => void,
 *   onPrev?: () => void,
 *   onNext?: () => void,
 * }} options
 */
export function useFocusTrap({ containerRef, isActive, onEscape, onPrev, onNext }) {
  let previouslyFocusedEl = null

  function getFocusableElements() {
    const container = containerRef.value
    if (!container) return []
    // `offsetParent !== null` excluye nodos ocultos por `display: none` en CSS
    return Array.from(container.querySelectorAll(FOCUSABLE_SELECTOR)).filter(
      (el) => el.offsetParent !== null,
    )
  }

  function handleKeyDown(event) {
    if (!isActive.value) return

    if (event.key === 'Escape') {
      onEscape?.()
      return
    }

    if (event.key === 'ArrowRight') {
      onNext?.()
      return
    }

    if (event.key === 'ArrowLeft') {
      onPrev?.()
      return
    }

    if (event.key !== 'Tab') return

    const focusables = getFocusableElements()
    if (focusables.length === 0) {
      event.preventDefault()
      return
    }

    const first = focusables[0]
    const last = focusables[focusables.length - 1]
    const active = document.activeElement

    if (event.shiftKey) {
      if (active === first || !containerRef.value?.contains(active)) {
        event.preventDefault()
        last.focus()
      }
    } else if (active === last || !containerRef.value?.contains(active)) {
      event.preventDefault()
      first.focus()
    }
  }

  function restoreFocus() {
    // `preventScroll: true` evita que el navegador desplace la página al devolver el foco al elemento disparador
    if (previouslyFocusedEl && typeof previouslyFocusedEl.focus === 'function') {
      previouslyFocusedEl.focus({ preventScroll: true })
    }
    previouslyFocusedEl = null
  }

  watch(isActive, async (active) => {
    if (typeof window === 'undefined' || typeof document === 'undefined') return

    if (active) {
      previouslyFocusedEl = document.activeElement
      window.addEventListener('keydown', handleKeyDown)
      await nextTick()
      const focusables = getFocusableElements()
      if (focusables.length > 0) {
        focusables[0].focus({ preventScroll: true })
      } else {
        containerRef.value?.focus({ preventScroll: true })
      }
    } else {
      window.removeEventListener('keydown', handleKeyDown)
      await nextTick()
      restoreFocus()
    }
  })

  onBeforeUnmount(() => {
    if (typeof window !== 'undefined') {
      window.removeEventListener('keydown', handleKeyDown)
    }
    restoreFocus()
  })
}
