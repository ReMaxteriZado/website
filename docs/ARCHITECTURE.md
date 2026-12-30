# Guía de Arquitectura y Desarrollo

Esta guía explica cómo está organizado el proyecto, dónde debe ubicarse cada tipo de código y qué convenciones técnicas conviene respetar al ampliarlo o mantenerlo.

---

## 1. Filosofía organizativa

La aplicación utiliza una **estructura híbrida pragmática**:
- **Capas técnicas en la raíz de `src/`** (`config`, `data`, `i18n`, `router`, `services`, `utils`, `composables`, `views`) para preocupaciones transversales.
- **Agrupación por rol visual y sección dentro de `src/components/`**:
  - `components/layout/`: elementos singleton del shell de página (`AppNavbar`, `AppFooter`, `AppCustomCursor`).
  - `components/ui/`: primitivas reutilizables desacopladas de una sección concreta (`SectionTitle`, `DetailModal`, `CodeWindow`, `ParticlesCanvas`).
  - `components/sections/`: bloques funcionales de `HomeView` (`hero/`, `about/`, `knowledge/`, `experience/`, `github/`).

### ¿Dónde coloco código nuevo?

| Si necesitas añadir... | Carpeta destino | Regla clave |
| :--- | :--- | :--- |
| Datos del autor, enlaces o configuración de entorno/SEO | `src/config/` | `profile.js` es la fuente única de verdad (SSOT). |
| Un listado estático (habilidades, experiencias, secciones) | `src/data/` | Solo datos declarativos e inmutables (`Object.freeze`). |
| Una función pura (fechas, strings, parseo, resolución de rutas) | `src/utils/` | Sin estado reactivo ni dependencias de Vue/DOM. |
| Un efecto global del navegador invocado desde `main.js` o `router` | `src/services/` | No convertir en composable `use*` si no usa ciclo de vida Vue. |
| Lógica reactiva reutilizable con `ref`/`computed`/hooks Vue | `src/composables/` | Siempre limpiar listeners, timers y observers en `onBeforeUnmount`. |
| Un texto visible en la interfaz | `src/i18n/locales/` | Añadir la misma clave en `es.js` y `en.js`. |
| Un color o superficie dependiente del modo oscuro | `src/assets/styles/theme.scss` | Definir variable CSS en `:root` y `.app-dark`; consumirla en `<style scoped>`. |

---

## 2. Flujo de arranque y estado

1. **`src/main.js`**:
   - Registra lenguajes de Highlight.js (`javascript`, `scss`, `html`).
   - Inicializa el tema (`initTheme()`) y la vibración háptica delegada (`initButtonVibration()`).
   - Registra `router`, `i18n`, `PrimeVue` (usando `config/primevue.js`), `hljsVuePlugin` y la directiva `v-tooltip` **antes** de `app.mount('#app')`.
   - Espera `router.isReady()` y oculta la pantalla de carga inicial mediante `dismissLoadingScreen()`.
2. **Gestión de estado sin Vuex/Pinia**:
   - El estado compartido de la aplicación se reduce a dos ámbitos pequeños gestionados como composables singleton con Composition API:
     - `useTheme()`: preferencia claro/oscuro sincronizada con `localStorage('theme')`, `.app-dark` en `<html>` y `prefers-color-scheme`.
     - `useDetailModal()`: sección activa (`'knowledge' | 'experience' | null`) e índice actual. Los textos e imágenes se derivan mediante `computed`, garantizando actualización inmediata si cambia el idioma.

---

## 3. Catálogo de Composables (`src/composables/`)

| Composable | Propósito | Efectos secundarios / Limpieza |
| :--- | :--- | :--- |
| `useTheme` | Consultar y alternar el tema claro/oscuro. | Lee/escribe `localStorage('theme')`, actualiza `.app-dark` y `color-scheme` en `<html>`, escucha cambios del SO solo si no hay preferencia manual. |
| `useDetailModal` | Abrir, cerrar y paginar el modal de vista detallada. | Ninguno sobre el DOM; estado reactivo en memoria. |
| `useBodyScrollLock` | Bloquear scroll del documento al abrir overlays evitando saltos de layout y scroll de fondo en iOS Safari. | Modifica estilos de `body`/`html` compensando `scrollbarWidth`; desbloquea siempre en `onBeforeUnmount`. |
| `useFocusTrap` | Accesibilidad WAI-ARIA en modales (`Tab` circular, foco inicial, `Escape`, flechas y restauración de foco). | Listener `keydown` en `window` y gestión de `document.activeElement`; limpia al cerrar o desmontar. |
| `useCustomCursor` | Posicionamiento GPU (`translate3d`) y acople magnético a `.hover-element`. | Solo activo bajo `(hover: hover) and (pointer: fine)`; listeners pasivos + `rAF`, limpieza total en `onBeforeUnmount`. |
| `useScrollSpy` | Detectar sección activa según scroll y sincronizar con `route.hash`. | Listener pasivo `scroll` con `rAF` y bloqueo temporal tras clic manual (`750ms`). |
| `useHorizontalOverflow` | Calcular flechas, máscaras laterales y centrado en pistas desplazables horizontalmente. | `ResizeObserver` sobre la pista + `window` `resize`; desconectado en `onBeforeUnmount`. |
| `useElementVisibility` | Indicar si un elemento está en viewport y la pestaña activa para pausar animaciones. | `IntersectionObserver` + `visibilitychange`; desconectado en `onBeforeUnmount`. |

---

## 4. Convenciones de UI, Estilos e Interacción

- **Estilos `scoped` obligatorios:** Ningún componente `.vue` debe abrir un bloque `<style>` global para `.app-dark`. Todos los tokens temáticos viven en `src/assets/styles/theme.scss`.
- **Variables SCSS globales (`src/assets/styles/variables.scss`):** Vite inyecta este archivo en todos los estilos vía `additionalData`. **No escribir reglas CSS reales aquí** (solo variables `$*` y mixins), para evitar duplicar CSS en cada componente.
- **Cursor magnético (`.hover-element*`):**
  - `.hover-element`: acopla el aro exterior al bounding box del elemento con margen (`20px`).
  - `.hover-element-fit`: acopla el aro al tamaño exacto sin margen.
  - `.hover-element-without-bg`: mantiene el aro transparente sin relleno parpadeante.
- **Vibración háptica (`hapticsService.js`):**
  - Activa automáticamente en botones y enlaces en navegadores compatibles con `navigator.vibrate`.
  - Usa `data-vibrate="10,30"` para patrones personalizados o `data-no-vibrate` para excluir un contenedor.
- **Accesibilidad en tarjetas clicables:** `KnowledgeSection` y `ExperienceSection` usan un botón nativo dentro de `<h3>` con patrón *stretched-link* (`::after { inset: 0 }`) para que toda la tarjeta sea clicable sin perder la jerarquía semántica de encabezados.

---

## 5. Invariantes y puntos delicados

1. **Glifos del titular Hero (`src/data/heroGlyphs.js` + `HeroPaintableWords.vue`):**
   - Cada letra pintable requiere su ancho exacto en `HERO_LETTER_WIDTHS` y su `clip-path: path(...)` en `HeroPaintableWords.vue`.
   - Antes de cambiar `header.words` en `src/i18n/locales/*.js`, asegúrate de añadir los glifos de cualquier letra nueva que no esté en `{ F, R, O, N, T, E, D, V, L, P }`.
2. **Exhibición de código propio (`src/data/featuredComponents.js`):**
   - La sección `#my-github` importa con `?raw` los archivos `HeroPaintableWords.vue`, `HeroScrollIndicator.vue` y `AppCustomCursor.vue`. Si mueves o renombras alguno de estos tres componentes, actualiza sus rutas en `featuredComponents.js`, `src/config/seo.js` y `public/llms.txt`.
3. **SEO estático vs. dinámico (`index.html`, `vite.config.js`, `seoHeadService.js`):**
   - `index.html` contiene las etiquetas iniciales en español para rastreadores que no ejecutan JavaScript, mientras `seoHeadService.js` las actualiza dinámicamente al navegar entre `/es/` y `/en/`.
   - El plugin `seoEnvReplacePlugin` de `vite.config.js` reemplaza `%VITE_SITE_URL%` tanto en `index.html` como en `public/robots.txt`, `public/sitemap.xml` y `public/llms.txt`.
