/**
 * Desactiva la pantalla de carga inicial definida en `index.html` (`#loading-panel` y `body.loading`).
 *
 * Se invoca una vez resuelta la navegación inicial del router en `main.js`, desacoplando
 * la transición de salida del loader de cualquier vista concreta.
 *
 * Efectos secundarios:
 * - Añade la clase `.loaded` a `#loading-panel` (dispara la animación CSS de `public/loading.css`).
 * - Elimina la clase `.loading` de `document.body` para liberar el scroll.
 */
export function dismissLoadingScreen() {
  if (typeof document === 'undefined') return

  // Esperamos al siguiente frame para garantizar que Vue ya haya pintado el primer render antes de revelar la página
  window.requestAnimationFrame(() => {
    const loadingPanel = document.getElementById('loading-panel')
    loadingPanel?.classList.add('loaded')
    document.body?.classList.remove('loading')
  })
}
