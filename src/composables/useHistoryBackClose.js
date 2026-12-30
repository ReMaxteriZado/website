import { onBeforeUnmount, onMounted, watch } from 'vue'

const HISTORY_STATE_KEY = 'detailModalOpen'

/**
 * Integra el cierre de un overlay/modal con la navegación hacia atrás del navegador
 * (botón físico o gesto de retroceso en dispositivos móviles y botón "Atrás" de escritorio).
 *
 * - Al abrir (`isActive = true`), añade una entrada al historial preservando el estado de Vue Router.
 * - Si el usuario navega hacia atrás (`popstate`), cierra el overlay en lugar de abandonar la web.
 * - Si el overlay se cierra por otro medio (botón cerrar o `Escape`), elimina la entrada añadida
 *   para no dejar pasos fantasma en el historial.
 *
 * @param {import('vue').Ref<boolean>} isActive - Estado reactivo de apertura del overlay.
 * @param {() => void} onClose - Callback invocado para cerrar el overlay al pulsar "Atrás".
 */
export function useHistoryBackClose(isActive, onClose) {
  let hasPushedEntry = false
  let isPoppingProgrammatically = false
  let isListening = false

  function pushModalEntry() {
    if (typeof window === 'undefined' || hasPushedEntry) return

    const currentState =
      window.history.state && typeof window.history.state === 'object' ? window.history.state : {}

    window.history.pushState(
      {
        ...currentState,
        [HISTORY_STATE_KEY]: true,
      },
      '',
      window.location.href,
    )
    hasPushedEntry = true
  }

  function handlePopState() {
    if (isPoppingProgrammatically) {
      isPoppingProgrammatically = false
      // Si el usuario reabrió el modal antes de que finalizara el `history.back()` asíncrono,
      // volvemos a registrar la entrada para que el siguiente gesto "Atrás" siga cerrándolo.
      if (isActive.value) {
        pushModalEntry()
      }
      return
    }

    if (isActive.value && hasPushedEntry) {
      hasPushedEntry = false
      onClose()
    }
  }

  function ensureListener() {
    if (isListening || typeof window === 'undefined') return
    window.addEventListener('popstate', handlePopState)
    isListening = true
  }

  function removeListener() {
    if (!isListening || typeof window === 'undefined') return
    window.removeEventListener('popstate', handlePopState)
    isListening = false
  }

  watch(isActive, (active) => {
    if (typeof window === 'undefined') return

    if (active) {
      ensureListener()
      if (!isPoppingProgrammatically) {
        pushModalEntry()
      }
    } else if (hasPushedEntry) {
      hasPushedEntry = false
      isPoppingProgrammatically = true
      window.history.back()
    }
  })

  onMounted(() => {
    if (isActive.value) {
      ensureListener()
      pushModalEntry()
    }
  })

  onBeforeUnmount(() => {
    removeListener()
    hasPushedEntry = false
    isPoppingProgrammatically = false
  })
}
