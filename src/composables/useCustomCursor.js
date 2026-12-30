import { onBeforeUnmount, onMounted, readonly, ref } from 'vue'

const FINE_POINTER_QUERY = '(hover: hover) and (pointer: fine)'
const DEFAULT_OUTER_SIZE = 40

/**
 * Controla el cursor magnético personalizado utilizando únicamente `transform: translate3d(...)`
 * sincronizado con `requestAnimationFrame`, sin `setInterval` ni `MutationObserver` sobre el DOM.
 * Solo se activa en dispositivos con puntero fino (`(hover: hover) and (pointer: fine)`).
 *
 * Clases de contrato soportadas en cualquier elemento interactivo:
 * - `.hover-element`: acopla el aro exterior al bounding box del elemento.
 * - `.hover-element-fit`: acopla el aro al tamaño exacto sin margen extra.
 * - `.hover-element-without-bg`: desactiva el relleno translúcido y el parpadeo en hover.
 *
 * @param {{
 *   outerRef: import('vue').Ref<HTMLElement | null>,
 *   innerRef: import('vue').Ref<HTMLElement | null>,
 * }} refs
 * @returns {{ isEnabled: import('vue').DeepReadonly<import('vue').Ref<boolean>> }}
 */
export function useCustomCursor({ outerRef, innerRef }) {
  const isEnabled = ref(false)

  let mediaQuery = null
  let activeHoverEl = null
  // Posición inicial fuera del viewport para no mostrar el cursor en (0, 0) antes del primer movimiento
  let pointerX = -100
  let pointerY = -100
  let rafId = null
  let revalidateRafId = null
  let listenersAttached = false

  function applyCursorPosition() {
    rafId = null
    const inner = innerRef.value
    const outer = outerRef.value
    if (!inner || !outer) return

    inner.style.transform = `translate3d(${pointerX}px, ${pointerY}px, 0) translate(-50%, -50%)`

    if (!activeHoverEl) {
      outer.style.transform = `translate3d(${pointerX}px, ${pointerY}px, 0) translate(-50%, -50%)`
    }
  }

  function schedulePositionUpdate() {
    if (rafId !== null) return
    rafId = window.requestAnimationFrame(applyCursorPosition)
  }

  function snapOuterToElement(el) {
    const outer = outerRef.value
    if (!outer) return

    const rect = el.getBoundingClientRect()
    if (rect.width === 0 || rect.height === 0) {
      releaseHover()
      return
    }

    const fitElement = el.classList.contains('hover-element-fit')
    const withoutBgElement = el.classList.contains('hover-element-without-bg')
    const gap = fitElement ? 0 : 20

    outer.classList.add('hovering')
    outer.classList.toggle('hovering-without-bg', withoutBgElement)
    outer.style.width = `${rect.width + gap}px`
    outer.style.height = `${rect.height + gap}px`
    outer.style.transform = `translate3d(${rect.left - gap / 2}px, ${rect.top - gap / 2}px, 0)`

    const elementRadius = window.getComputedStyle(el).borderRadius
    const baseRadius = elementRadius === '0px' ? '4px' : elementRadius
    outer.style.borderRadius = fitElement ? baseRadius : `calc(${baseRadius} + 4px)`
  }

  function releaseHover() {
    if (!activeHoverEl) return
    activeHoverEl = null

    const outer = outerRef.value
    if (!outer) return

    outer.classList.remove('hovering', 'hovering-without-bg')
    outer.style.width = `${DEFAULT_OUTER_SIZE}px`
    outer.style.height = `${DEFAULT_OUTER_SIZE}px`
    outer.style.borderRadius = '100%'
    schedulePositionUpdate()
  }

  /**
   * Comprueba mediante `elementFromPoint` si el elemento acoplado sigue siendo el objetivo real
   * bajo el puntero tras cambios de UI (apertura/cierre de modales, desmontaje, scroll o cambio
   * de tamaño). Evita que el aro quede fijado sobre elementos ocultos o cubiertos por overlays.
   */
  function revalidateActiveHover() {
    revalidateRafId = null
    if (!activeHoverEl) return

    if (!activeHoverEl.isConnected) {
      releaseHover()
      return
    }

    const topEl = document.elementFromPoint(pointerX, pointerY)
    if (!topEl) {
      releaseHover()
      return
    }

    if (activeHoverEl === topEl || activeHoverEl.contains(topEl)) {
      snapOuterToElement(activeHoverEl)
      return
    }

    const nextHoverEl = topEl.closest('.hover-element')
    if (nextHoverEl) {
      activeHoverEl = nextHoverEl
      snapOuterToElement(nextHoverEl)
    } else {
      releaseHover()
    }
  }

  function scheduleRevalidation() {
    if (!activeHoverEl || revalidateRafId !== null) return
    revalidateRafId = window.requestAnimationFrame(revalidateActiveHover)
  }

  function handlePointerMove(event) {
    // En portátiles táctiles híbridos ignoramos eventos táctiles/lápiz para no descolocar el cursor de ratón
    if (event.pointerType && event.pointerType !== 'mouse') return
    pointerX = event.clientX
    pointerY = event.clientY

    if (activeHoverEl) {
      const target = event.target
      if (
        !activeHoverEl.isConnected ||
        (target instanceof Node && !activeHoverEl.contains(target))
      ) {
        const nextHoverEl = target instanceof Element ? target.closest('.hover-element') : null
        if (nextHoverEl) {
          activeHoverEl = nextHoverEl
          snapOuterToElement(nextHoverEl)
        } else {
          releaseHover()
        }
      }
    }

    schedulePositionUpdate()
  }

  function handlePointerDown() {
    outerRef.value?.classList.add('mousedown')
    innerRef.value?.classList.add('mousedown')
  }

  function handlePointerUp() {
    outerRef.value?.classList.remove('mousedown')
    innerRef.value?.classList.remove('mousedown')
  }

  function handleMouseOver(event) {
    const target = event.target
    if (!(target instanceof Element)) return

    const el = target.closest('.hover-element')
    if (!el) return

    activeHoverEl = el
    snapOuterToElement(el)
  }

  function handleMouseOut(event) {
    const target = event.target
    if (!(target instanceof Element)) return

    const el = target.closest('.hover-element')
    if (!el) return
    if (event.relatedTarget instanceof Node && el.contains(event.relatedTarget)) return

    releaseHover()
  }

  function attachListeners() {
    if (listenersAttached) return
    listenersAttached = true

    document.addEventListener('pointermove', handlePointerMove, { passive: true })
    document.addEventListener('pointerdown', handlePointerDown, { passive: true })
    document.addEventListener('pointerup', handlePointerUp, { passive: true })
    document.addEventListener('pointercancel', handlePointerUp, { passive: true })
    document.addEventListener('mouseover', handleMouseOver, { passive: true })
    document.addEventListener('mouseout', handleMouseOut, { passive: true })
    document.addEventListener('click', scheduleRevalidation, { passive: true, capture: true })
    document.addEventListener('keydown', scheduleRevalidation, { passive: true })
    document.addEventListener('scroll', scheduleRevalidation, { passive: true, capture: true })
    document.addEventListener('transitionend', scheduleRevalidation, { passive: true })
    document.addEventListener('transitioncancel', scheduleRevalidation, { passive: true })
    document.addEventListener('animationend', scheduleRevalidation, { passive: true })
    document.addEventListener('animationcancel', scheduleRevalidation, { passive: true })
    window.addEventListener('resize', scheduleRevalidation, { passive: true })
    window.addEventListener('popstate', scheduleRevalidation)
    window.addEventListener('blur', releaseHover)
  }

  function detachListeners() {
    if (!listenersAttached) return
    listenersAttached = false

    document.removeEventListener('pointermove', handlePointerMove)
    document.removeEventListener('pointerdown', handlePointerDown)
    document.removeEventListener('pointerup', handlePointerUp)
    document.removeEventListener('pointercancel', handlePointerUp)
    document.removeEventListener('mouseover', handleMouseOver)
    document.removeEventListener('mouseout', handleMouseOut)
    document.removeEventListener('click', scheduleRevalidation, { capture: true })
    document.removeEventListener('keydown', scheduleRevalidation)
    document.removeEventListener('scroll', scheduleRevalidation, { capture: true })
    document.removeEventListener('transitionend', scheduleRevalidation)
    document.removeEventListener('transitioncancel', scheduleRevalidation)
    document.removeEventListener('animationend', scheduleRevalidation)
    document.removeEventListener('animationcancel', scheduleRevalidation)
    window.removeEventListener('resize', scheduleRevalidation)
    window.removeEventListener('popstate', scheduleRevalidation)
    window.removeEventListener('blur', releaseHover)

    if (rafId !== null) {
      window.cancelAnimationFrame(rafId)
      rafId = null
    }
    if (revalidateRafId !== null) {
      window.cancelAnimationFrame(revalidateRafId)
      revalidateRafId = null
    }
    activeHoverEl = null
  }

  function syncPointerCapability(matches) {
    isEnabled.value = matches
    if (matches) {
      attachListeners()
    } else {
      detachListeners()
    }
  }

  function handleMediaChange(event) {
    syncPointerCapability(event.matches)
  }

  onMounted(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return
    mediaQuery = window.matchMedia(FINE_POINTER_QUERY)
    syncPointerCapability(mediaQuery.matches)
    mediaQuery.addEventListener('change', handleMediaChange)
  })

  onBeforeUnmount(() => {
    mediaQuery?.removeEventListener('change', handleMediaChange)
    detachListeners()
  })

  return {
    isEnabled: readonly(isEnabled),
  }
}
