import { onBeforeUnmount, watch } from 'vue'

/**
 * Bloquea y restaura el scroll vertical del documento compensando el ancho de la barra de scroll
 * para evitar saltos de layout al abrir o cerrar overlays a pantalla completa.
 *
 * @param {import('vue').Ref<boolean>} isLocked - Estado reactivo que controla el bloqueo.
 */
export function useBodyScrollLock(isLocked) {
  let locked = false
  let savedScrollY = 0

  function lock() {
    if (locked || typeof window === 'undefined' || typeof document === 'undefined') return

    savedScrollY = window.scrollY || document.documentElement.scrollTop || 0
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth

    document.documentElement.style.overflow = 'hidden'
    document.documentElement.style.overscrollBehavior = 'none'

    // Se fija `body` con `top: -scrollY` en lugar de usar solo `overflow: hidden` porque iOS Safari
    // permite hacer scroll de fondo cuando únicamente se oculta el overflow.
    document.body.style.position = 'fixed'
    document.body.style.top = `-${savedScrollY}px`
    document.body.style.left = '0'
    document.body.style.right = '0'
    document.body.style.width = '100%'
    document.body.style.overflow = 'hidden'
    document.body.style.overscrollBehavior = 'none'

    // Compensa el ancho de la barra de scroll en escritorio para evitar saltos horizontales de layout
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`
    }

    locked = true
  }

  function unlock() {
    if (!locked || typeof window === 'undefined' || typeof document === 'undefined') return

    const scrollYToRestore = savedScrollY

    document.documentElement.style.overflow = ''
    document.documentElement.style.overscrollBehavior = ''

    document.body.style.position = ''
    document.body.style.top = ''
    document.body.style.left = ''
    document.body.style.right = ''
    document.body.style.width = ''
    document.body.style.overflow = ''
    document.body.style.overscrollBehavior = ''
    document.body.style.paddingRight = ''

    // Fuerza el recálculo de layout tras quitar `position: fixed` antes de restaurar el scroll
    // para evitar que el compositor móvil desincronice el hit-testing de elementos fijos (`AppNavbar`).
    void document.body.offsetHeight

    // Desactiva temporalmente `scroll-behavior: smooth` para restaurar la posición al instante sin animación visible
    const prevHtmlScrollBehavior = document.documentElement.style.scrollBehavior
    const prevBodyScrollBehavior = document.body.style.scrollBehavior
    document.documentElement.style.scrollBehavior = 'auto'
    document.body.style.scrollBehavior = 'auto'
    window.scrollTo(0, scrollYToRestore)
    document.documentElement.style.scrollBehavior = prevHtmlScrollBehavior
    document.body.style.scrollBehavior = prevBodyScrollBehavior

    locked = false
  }

  watch(
    isLocked,
    (active) => {
      if (active) {
        lock()
      } else {
        unlock()
      }
    },
    { immediate: true },
  )

  onBeforeUnmount(() => {
    unlock()
  })
}
