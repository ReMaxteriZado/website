# AGENTS.md — Guía Operativa para Agentes de IA

Instrucciones permanentes de arquitectura, estilo y validación para cualquier agente de IA que modifique o amplíe este repositorio. Lee este documento antes de proponer o escribir código.

---

## 1. Contexto del Proyecto

Portfolio profesional bilingüe (`/es/`, `/en/`) desarrollado como **Single Page Application (SPA)** estática sin backend propio, con alto foco en microinteracciones visuales, animaciones Canvas/CSS, accesibilidad y SEO técnico.

### Stack tecnológico real
- **Core:** Vue `3.5` (Composition API + `<script setup>`), JavaScript ESM (`jsconfig.json`, **sin TypeScript**), Vite `6`.
- **Enrutado e i18n:** Vue Router `4` (`/:locale(en|es)/`), Vue I18n `10` (`legacy: false`, idiomas `es` y `en`).
- **Estilos y UI:** SASS/SCSS, tokens CSS propios en `theme.scss`, PrimeVue `4` (`@primeuix/themes` preset Aura; uso puntual de `ToggleSwitch` y directiva `v-tooltip`), PrimeFlex `4`, PrimeIcons `7`.
- **Integraciones visuales:** Highlight.js (`@highlightjs/vue-plugin` con lenguajes `javascript`, `scss`, `html`) y `public/scripts/particles.min.js` (cargado globalmente con `defer` en `index.html`).
- **Calidad:** ESLint `9` (Flat Config) + Prettier `3`.

### Arquitectura híbrida y responsabilidades por capa

```text
src/
├── assets/          # Recursos estáticos: fuentes Variable, imágenes y estilos globales
│   └── styles/      # variables.scss (solo tokens SCSS), theme.scss (custom properties), app.scss (base)
├── components/
│   ├── layout/      # Shell singleton de página: AppNavbar, AppFooter, AppCustomCursor
│   ├── ui/          # Primitivas reutilizables sin dominio fijo: SectionTitle, DetailModal, CodeWindow, ParticlesCanvas
│   └── sections/    # Secciones funcionales de HomeView: hero/, about/, knowledge/, experience/, github/
├── composables/     # Estado reactivo y lógica ligada al ciclo de vida de Vue (prefijo use*)
├── config/          # Configuración estática: env.js, primevue.js, profile.js (SSOT), seo.js
├── data/            # Catálogos declarativos inmutables: skills, experiences, featuredComponents, navigation, heroGlyphs
├── i18n/            # Instancia vue-i18n y diccionarios locales/{es,en}.js
├── router/          # Rutas localizadas y sincronización de idioma + metadatos SEO
├── services/        # Efectos secundarios imperativos del navegador (loadingScreen, seoHead, haptics)
├── utils/           # Funciones puras sin estado ni dependencias de Vue/DOM (dateRange, sfcExtractor, assetUrl)
└── views/           # Vistas de ruta (HomeView.vue)
```

*(Consulta `docs/ARCHITECTURE.md` para detalles ampliados de cada módulo).*

---

## 2. Convenciones de Código

- **Nomenclatura (siempre en inglés para código e identificadores):**
  - **Componentes Vue:** `PascalCase.vue` (`App*` en `layout/`, nombres descriptivos en `ui/`, `*Section.vue` y subcomponentes de apoyo en `sections/<area>/`).
  - **Composables:** `camelCase` con prefijo `use*` (`useDetailModal.js`, `useCustomCursor.js`).
  - **Servicios:** `camelCase` con sufijo `*Service.js` (`seoHeadService.js`, `hapticsService.js`).
  - **Utilidades y catálogos:** `camelCase.js` (`dateRange.js`, `featuredComponents.js`).
  - **Constantes de dominio y configuración:** `UPPER_SNAKE_CASE` protegidas con `Object.freeze(...)` (`PROFILE`, `SKILLS`, `EXPERIENCES`, `NAV_SECTIONS`, `FEATURED_COMPONENTS`).
  - **Custom properties CSS:** `--kebab-case` definidas en `src/assets/styles/theme.scss`.
- **Estructura de SFCs Vue:**
  - Orden estricto de bloques: `<script setup>` → `<template>` → `<style lang="scss" scoped>`.
  - **Todos los estilos de componentes deben llevar `scoped`.** Prohibido añadir bloques `<style>` globales en archivos `.vue` para sobreescribir `.app-dark`.
- **Composition API:**
  - Usar exclusivamente `<script setup>`, `defineProps`, `defineEmits`, `ref`, `computed` y `watch`.
  - No utilizar Options API.
  - Todo listener (`window`/`document`), `setInterval`, `setTimeout`, `requestAnimationFrame`, `ResizeObserver` o `IntersectionObserver` creado en un componente o composable **debe limpiarse explícitamente en `onBeforeUnmount`**.
- **JavaScript (sin TypeScript):**
  - El proyecto es 100 % JavaScript ESM. No crees archivos `.ts` ni `<script setup lang="ts">` salvo solicitud explícita del usuario.
  - Tipa contratos, opciones y retornos complejos mediante **JSDoc**.
- **Imports, exports y formato:**
  - Usa siempre el alias `@/` para cualquier import dentro de `src/` (evita rutas relativas profundas como `../../../`).
  - En archivos de Node (`vite.config.js`), usa el prefijo explícito `node:` (`node:fs`, `node:path`, `node:process`).
  - Prefiere *named exports* en `composables/`, `services/`, `utils/`, `data/` y `config/`.
  - Respeta `.prettierrc.json`: sin punto y coma (`semi: false`), comillas simples (`singleQuote: true`) y ancho máximo de `100` columnas.

---

## 3. Reglas de Arquitectura y Toma de Decisiones

- **¿Dónde coloco un componente nuevo?**
  - En `components/layout/` si es único para toda la ventana/shell.
  - En `components/ui/` si es reutilizable entre distintas secciones y no conoce datos del autor.
  - En `components/sections/<seccion>/` si pertenece a una sección concreta del portfolio.
- **¿Cuándo creo un composable (`src/composables/`)?**
  - **Únicamente** cuando la lógica gestione estado reactivo de Vue (`ref`, `computed`) o necesite hooks de ciclo de vida (`onMounted`, `onBeforeUnmount`, `watch`).
  - **Prohibido** ejecutar accesos a `window`, `document` o `localStorage` en el nivel superior del módulo al importarlo; difiérelos a `onMounted` o a una función `init*()` explícita.
- **¿Cuándo creo un servicio (`src/services/`)?**
  - Cuando sea lógica imperativa del navegador invocada desde `main.js` o `router/index.js` fuera del árbol de componentes (ej. manipular `<head>`, ocultar `#loading-panel`, delegación global háptica).
  - No existen llamadas a APIs externas: **no crees clientes HTTP ni capas `api/` especulativas**.
- **¿Dónde ubico utilidades y datos?**
  - Cálculos deterministas, formateos, parseo de strings o resolución estática de imágenes (`import.meta.glob` en `assetUrl.js`) van en `src/utils/`.
  - Listados estáticos van en `src/data/` y textos traducibles en `src/i18n/locales/{es,en}.js` (manteniendo paridad exacta de claves entre ambos idiomas).
  - Datos personales, contacto y URLs oficiales viven únicamente en `src/config/profile.js` (**SSOT**).
- **Gestión de estado y comunicación:**
  - **No uses Vuex ni instales Pinia.** El proyecto gestiona su estado compartido mínimo mediante composables singleton (`useTheme`, `useDetailModal`).
  - En estado compartido, almacena **solo claves o índices primitivos** y deriva los textos/imágenes con `computed` + `useI18n()`. Nunca guardes funciones ni strings ya traducidos en estado global.
  - Entre padre e hijo directo usa `props` y `emits` explícitos (`v-model:minimized`, `@select`, `@hover-change`).

---

## 4. Principios de Clean Code

- **Responsabilidad única (SRP):** Los componentes presentan UI y coordinan eventos; los cálculos viven en `utils/`, los datos en `data/` y los efectos DOM complejos en `composables/`.
- **Evitar sobre-fragmentación:** No extraigas subcomponentes triviales de 20–30 líneas (como tarjetas simples que solo se usan en un bucle `v-for` local) si ello solo añade *prop drilling*. Extrae subcomponentes cuando aíslen complejidad interactiva o algorítmica real (ej. `ExperienceTimeline.vue`, `CodeWindow.vue`).
- **Rendimiento consciente:**
  - Cualquier animación continua (`requestAnimationFrame` o Canvas) debe pausarse cuando salga del viewport o la pestaña esté oculta apoyándose en `useElementVisibility`.
  - Evita medir el DOM (`getBoundingClientRect`, `getComputedStyle`) en cada evento `mousemove`/`pointermove` sin cachear geometría ni agrupar en `requestAnimationFrame`.
  - Para animaciones de seguimiento de puntero usa `transform: translate3d(...)`, nunca `top`/`left`.
- **Accesibilidad:** Mantén semántica nativa (`<button>`, jerarquía `<h1>`–`<h3>`, *stretched-link* en tarjetas clicables, `useFocusTrap` y `useBodyScrollLock` en modales).

---

## 5. Estándares de Documentación

- **Idioma:**
  - **Español** para comentarios en código, bloques JSDoc, mensajes de advertencia internos y documentación Markdown (`README.md`, `docs/*`).
  - **Inglés** para nombres de archivos, variables, funciones, constantes, props, emits y selectores CSS.
- **Uso de JSDoc:**
  - Añade JSDoc en composables, servicios, utilidades compartidas y funciones cuyos parámetros, retorno o efectos secundarios no sean evidentes.
  - En componentes Vue complejos, incluye un comentario breve al inicio de `<script setup>` indicando responsabilidad, props/emits relevantes y restricciones o comportamientos especiales.
- **Calidad de comentarios:**
  - Explica **POR QUÉ** se toma una decisión no obvia (quirks de iOS Safari, compensación de escalado en Canvas, límites de librerías de terceros, reglas de negocio).
  - **Evita** comentarios redundantes que repitan qué hace literalmente el código y elimina cualquier comentario que quede desactualizado tras un cambio.

---

## 6. Restricciones e Invariantes del Proyecto

1. **No instales dependencias nuevas** (ni de runtime ni de desarrollo) sin autorización explícita del usuario.
2. **No modifiques contratos públicos existentes** (rutas `/`, `/es/`, `/en/`, IDs de anclas `#header`, `#about-me`, `#my-knowledge`, `#experience`, `#my-github`, `#footer`, ni la clave `'theme'` / clase `.app-dark`) sin justificación aprobada.
3. **No alteres funcionalidades ni estilos ajenos a la tarea solicitada.**
4. **No ignores errores de lint, formato o consola existentes** en los archivos que toques.
5. **Respeta las invariantes técnicas críticas del repositorio:**
   - **Glifos del Hero (`src/data/heroGlyphs.js` + `HeroPaintableWords.vue`):** `header.words` en `i18n` solo puede contener letras con ancho y `clip-path` SVG registrados (`F, R, O, N, T, E, D, V, L, P`), salvo que añadas los nuevos paths SVG y anchos correspondientes.
   - **Visor de código en vivo (`src/data/featuredComponents.js`):** Importa componentes reales con `?raw`. Si renombras o mueves `HeroPaintableWords.vue`, `HeroScrollIndicator.vue` o `AppCustomCursor.vue`, actualiza atómicamente `featuredComponents.js`, `src/config/seo.js` y `public/llms.txt`.
   - **Inyección global SCSS (`src/assets/styles/variables.scss`):** Vite inyecta este archivo en cada componente mediante `additionalData`. **Nunca añadas reglas CSS que emitan estilos** en `variables.scss` (solo variables `$*`); los tokens CSS van en `theme.scss` y las reglas globales en `app.scss`.
   - **Contratos DOM globales:** Respeta las clases `.hover-element`, `.hover-element-fit`, `.hover-element-without-bg` (consumidas por `useCustomCursor`), los atributos `data-vibrate` / `data-no-vibrate` (consumidos por `hapticsService`), el placeholder `%VITE_SITE_URL%` en `index.html` y `public/{robots.txt,sitemap.xml,llms.txt}` (procesado por `seoEnvReplacePlugin` en `vite.config.js`), y ten presente que `destroypJS()` de `particles.min.js` sobrescribe `window.pJSDom = null` si no se preserva manualmente el array.

---

## 7. Validaciones Obligatorias

Antes de dar por finalizada cualquier tarea de código, ejecuta y verifica estos comandos reales definidos en `package.json`:

```sh
# 1. Linting con ESLint (debe terminar con 0 errores y 0 warnings)
npm run lint

# 2. Formato con Prettier sobre src/ (o `npx prettier --check src/` para verificar en solo lectura)
npm run format

# 3. Build de producción con Vite (verifica compilación, imports, SCSS y reemplazo SEO en dist/)
npm run build
```

- **Type checking:** El proyecto **no tiene TypeScript ni script de type-checking** configurado en `package.json` (no inventes comandos como `npm run type-check`).
- **Tests automatizados:** El proyecto **no cuenta actualmente con suite de tests unitarios ni E2E** en `package.json`. Por ello, para cambios interactivos o visuales debes comprobar además la aplicación en ejecución (`npm run dev` o `npm run preview`) verificando ambas rutas (`/es/` y `/en/`), modo claro y oscuro, y viewports de escritorio y móvil.
