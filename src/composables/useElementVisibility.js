import { computed, onBeforeUnmount, onMounted, ref } from 'vue'

/**
 * Combina `IntersectionObserver` con `document.visibilityState` para indicar si un elemento
 * está actualmente visible en pantalla y la pestaña del navegador está activa.
 * Útil para pausar bucles Canvas o animaciones `requestAnimationFrame` fuera de viewport.
 *
 * @param {import('vue').Ref<HTMLElement | null>} targetRef
 * @param {IntersectionObserverInit} [options]
 * @returns {{ isVisible: import('vue').ComputedRef<boolean> }}
 */
export function useElementVisibility(targetRef, options = { threshold: 0.01 }) {
  // Valor optimista inicial: permite arrancar animaciones "above the fold" (ej. Hero) antes del primer callback del observer
  const isIntersecting = ref(true)
  const isTabVisible = ref(
    typeof document !== 'undefined' ? document.visibilityState === 'visible' : true,
  )

  let observer = null

  function handleVisibilityChange() {
    isTabVisible.value = document.visibilityState === 'visible'
  }

  onMounted(() => {
    if (typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', handleVisibilityChange)
    }

    if (typeof IntersectionObserver !== 'undefined' && targetRef.value) {
      observer = new IntersectionObserver((entries) => {
        const entry = entries[0]
        if (entry) {
          isIntersecting.value = entry.isIntersecting
        }
      }, options)
      observer.observe(targetRef.value)
    }
  })

  onBeforeUnmount(() => {
    if (typeof document !== 'undefined') {
      document.removeEventListener('visibilitychange', handleVisibilityChange)
    }
    if (observer) {
      observer.disconnect()
      observer = null
    }
  })

  const isVisible = computed(() => isIntersecting.value && isTabVisible.value)

  return { isVisible }
}
