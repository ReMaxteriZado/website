import { computed, onBeforeUnmount, onMounted, readonly, ref } from 'vue'

/**
 * Gestiona el estado de desbordamiento horizontal de una pista desplazable:
 * disponibilidad de flechas izquierda/derecha, clase CSS de máscara lateral,
 * desplazamiento incremental y centrado de un elemento hijo.
 *
 * @param {import('vue').Ref<HTMLElement | null>} trackRef
 */
export function useHorizontalOverflow(trackRef) {
  const canScrollLeft = ref(false)
  const canScrollRight = ref(false)

  let resizeObserver = null

  const hasOverflow = computed(() => canScrollLeft.value || canScrollRight.value)
  const maskClass = computed(() => {
    if (canScrollLeft.value && canScrollRight.value) return 'mask-both'
    if (canScrollLeft.value) return 'mask-left'
    if (canScrollRight.value) return 'mask-right'
    return ''
  })

  function updateOverflow() {
    const el = trackRef.value
    if (!el) return
    // Margen de 2px para absorber redondeos sub-píxel de `scrollWidth`/`clientWidth` en pantallas con zoom/DPR
    const threshold = 2
    canScrollLeft.value = el.scrollLeft > threshold
    canScrollRight.value = el.scrollLeft + el.clientWidth < el.scrollWidth - threshold
  }

  function scrollStep(direction) {
    const el = trackRef.value
    if (!el) return
    const step = Math.max(140, el.clientWidth * 0.6)
    el.scrollBy({
      left: direction * step,
      behavior: 'smooth',
    })
  }

  function centerElement(targetEl) {
    const container = trackRef.value
    if (!container || !targetEl) return
    if (container.scrollWidth <= container.clientWidth) return

    const targetCenter = targetEl.offsetLeft + targetEl.offsetWidth / 2
    const nextScrollLeft = targetCenter - container.clientWidth / 2
    container.scrollTo({
      left: Math.max(0, nextScrollLeft),
      behavior: 'smooth',
    })
  }

  onMounted(() => {
    updateOverflow()
    window.addEventListener('resize', updateOverflow, { passive: true })

    if (typeof ResizeObserver !== 'undefined' && trackRef.value) {
      resizeObserver = new ResizeObserver(updateOverflow)
      resizeObserver.observe(trackRef.value)
    }
  })

  onBeforeUnmount(() => {
    window.removeEventListener('resize', updateOverflow)
    if (resizeObserver) {
      resizeObserver.disconnect()
      resizeObserver = null
    }
  })

  return {
    canScrollLeft: readonly(canScrollLeft),
    canScrollRight: readonly(canScrollRight),
    hasOverflow,
    maskClass,
    updateOverflow,
    scrollStep,
    centerElement,
  }
}
