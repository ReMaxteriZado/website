# Portfolio Web — Alejandro Espino (`ReMaxteriZado`)

Aplicación **SPA bilingüe (`/es/`, `/en/`)** desarrollada con **Vue 3 (Composition API + `<script setup>`)**, **Vite 6**, **Vue Router 4**, **Vue I18n** y **SCSS**.

---

## Arquitectura del proyecto

Estructura híbrida pragmática con capas técnicas claras en `src/` y agrupación funcional por secciones en `src/components/`.

> Para la guía detallada de responsabilidades, catálogo de composables, convenciones CSS/A11y e invariantes técnicas, consulta **[docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md)**.

```text
src/
├── assets/          # Fuentes, imágenes y estilos base (variables.scss, theme.scss, app.scss)
├── components/
│   ├── layout/      # Shell global: AppNavbar, AppFooter, AppCustomCursor
│   ├── ui/          # Primitivas reutilizables: SectionTitle, DetailModal, CodeWindow, ParticlesCanvas
│   └── sections/    # Secciones de HomeView: hero/, about/, knowledge/, experience/, github/
├── composables/     # Estado reactivo y ciclo de vida Vue (useTheme, useDetailModal, useCustomCursor, etc.)
├── config/          # Configuración de entorno, PrimeVue, SEO y perfil (SSOT en profile.js)
├── data/            # Catálogos declarativos (skills, experiences, featuredComponents, navigation, heroGlyphs)
├── i18n/            # Configuración vue-i18n y diccionarios separados locales/{es,en}.js
├── router/          # Rutas localizadas /:locale(en|es)/ y sincronización SEO
├── services/        # Servicios imperativos de navegador (loadingScreen, seoHead, haptics)
├── utils/           # Utilidades puras sin estado (dateRange, sfcExtractor, assetUrl)
└── views/           # HomeView.vue
```

---

## Convenciones e invariantes importantes

- **Fuente única de verdad (`src/config/profile.js`):** Centraliza nombre, email, WhatsApp, LinkedIn, GitHub y repositorio para SEO y componentes UI.
- **Glifos del titular Hero (`src/data/heroGlyphs.js`):** `HeroPaintableWords.vue` renderiza cada letra con `<canvas>` + `clip-path: path(...)`. Las palabras en `i18n` (`header.words`) deben utilizar únicamente letras registradas en `HERO_LETTER_WIDTHS` (`F, R, O, N, T, E, D, V, L, P`).
- **Cursor magnético (`useCustomCursor.js`):** Solo se activa bajo `@media (hover: hover) and (pointer: fine)`. Los elementos interactivos usan las clases `.hover-element`, `.hover-element-fit` y `.hover-element-without-bg`.
- **Respuesta háptica (`hapticsService.js`):** Delegada en fase de captura. Puede personalizarse con `data-vibrate="10,30"` o excluirse con `data-no-vibrate`.
- **Tema claro/oscuro (`useTheme.js` + `theme.scss`):** Persistido en `localStorage('theme')` con clase `.app-dark` en `<html>` y tokens CSS semánticos centralizados.

---

## Variables de entorno

Copia `.env.example` como `.env.local` y configura el dominio base sin barra final:

```env
VITE_SITE_URL=https://www.remaxterizado.es
```

El plugin `seoEnvReplacePlugin` de `vite.config.js` sustituye automáticamente `%VITE_SITE_URL%` en `index.html`, `public/robots.txt`, `public/sitemap.xml` y `public/llms.txt` tanto en desarrollo como en build.

---

## Comandos

```sh
# Instalar dependencias
npm install

# Desarrollo con HMR
npm run dev

# Build de producción
npm run build

# Previsualizar build
npm run preview

# Linting (ESLint)
npm run lint

# Formateo (Prettier)
npm run format
```
