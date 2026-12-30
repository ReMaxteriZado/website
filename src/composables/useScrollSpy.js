import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'

/**
 * Rastrea la sección visible durante el scroll sincronizada con `route.hash`.
 * Bloquea temporalmente la actualización automática tras un clic manual para evitar parpadeos
 * mientras dura el desplazamiento suave.
 *
 * @param {{
 *   sectionHashes: string[],
 *   offsetRatio?: number,
 *   manualLockMs?: number,
 * }} options
 * @returns {{ activeHash: import('vue').Ref<string>, selectHash: (hash: string) => void }}
 */
export function useScrollSpy({ sectionHashes, offsetRatio = 0.35, manualLockMs = 750 }) {
  const route = useRoute()
  const defaultHash = sectionHashes[0] ?? '#header'
  const activeHash = ref(sectionHashes.includes(route.hash) ? route.hash : defaultHash)

  let scrollRaf = null
  let manualNavUntil = 0

  function updateFromScroll() {
    // Ignora eventos de scroll automáticos durante el desplazamiento suave tras un clic manual
    if (Date.now() < manualNavUntil || typeof window === 'undefined') return

    // Se considera activa la última sección cuyo borde superior haya cruzado el tercio superior del viewport
    const offset = window.innerHeight * offsetRatio
    let currentHash = defaultHash

    for (const hash of sectionHashes) {
      const section = document.querySelector(hash)
      if (!section) continue
      if (section.getBoundingClientRect().top <= offset) {
        currentHash = hash
      }
    }

    if (activeHash.value !== currentHash) {
      activeHash.value = currentHash
    }
  }

  function handleWindowScroll() {
    if (scrollRaf !== null) return
    scrollRaf = window.requestAnimationFrame(() => {
      scrollRaf = null
      updateFromScroll()
    })
  }

  function selectHash(hash) {
    activeHash.value = hash
    manualNavUntil = Date.now() + manualLockMs
  }

  watch(
    () => route.hash,
    (newHash) => {
      if (newHash && sectionHashes.includes(newHash)) {
        selectHash(newHash)
      }
    },
  )

  onMounted(() => {
    updateFromScroll()
    window.addEventListener('scroll', handleWindowScroll, { passive: true })
  })

  onBeforeUnmount(() => {
    window.removeEventListener('scroll', handleWindowScroll)
    if (scrollRaf !== null) {
      window.cancelAnimationFrame(scrollRaf)
      scrollRaf = null
    }
  })

  return {
    activeHash,
    selectHash,
  }
}
