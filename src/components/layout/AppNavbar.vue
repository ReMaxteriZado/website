<script setup>
/**
 * AppNavbar
 *
 * Responsabilidad: Barra de navegación principal (fija superior en escritorio; píldora flotante
 * inferior desplazable en móvil/tablet) con scroll-spy activo y selector de tema claro/oscuro.
 * Dependencias: `NAV_SECTIONS`, `useScrollSpy`, `useHorizontalOverflow` y `useTheme`.
 */
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import ToggleSwitch from 'primevue/toggleswitch'
import { NAV_SECTIONS } from '@/data/navigation'
import { useTheme } from '@/composables/useTheme'
import { useScrollSpy } from '@/composables/useScrollSpy'
import { useHorizontalOverflow } from '@/composables/useHorizontalOverflow'

const route = useRoute()
const { t, locale } = useI18n()
const { isDark } = useTheme()

const homeLocale = computed(() => route.params.locale || 'es')
const navbarRef = ref(null)
const linksTrackRef = ref(null)
const isScrolled = ref(false)
const linkElements = new Map()

const { activeHash, selectHash } = useScrollSpy({
  sectionHashes: NAV_SECTIONS.map((link) => link.hash),
})

const {
  canScrollLeft,
  canScrollRight,
  hasOverflow,
  maskClass,
  updateOverflow,
  scrollStep,
  centerElement,
} = useHorizontalOverflow(linksTrackRef)

let viewportRaf = null

/**
 * Calcula el borde inferior del viewport visual (`--navbar-vv-bottom`) para mantener la barra
 * móvil anclada por encima de las barras dinámicas del navegador y teclados virtuales en iOS/Android.
 */
function updateViewportPosition() {
  const navEl = navbarRef.value
  if (!navEl) return

  const visualViewport = window.visualViewport
  const viewportBottom = visualViewport
    ? Math.floor(visualViewport.offsetTop + visualViewport.height)
    : window.innerHeight
  navEl.style.setProperty('--navbar-vv-bottom', `${viewportBottom}px`)
  isScrolled.value = window.scrollY > 40
}

function scheduleViewportUpdate() {
  if (viewportRaf !== null) return
  viewportRaf = window.requestAnimationFrame(() => {
    viewportRaf = null
    updateViewportPosition()
  })
}

function setLinkRef(hash, el) {
  const domEl = el?.$el ?? el
  if (domEl) {
    linkElements.set(hash, domEl)
  } else {
    linkElements.delete(hash)
  }
}

function handleLinkClick(hash) {
  selectHash(hash)
  centerElement(linkElements.get(hash))

  // Vue Router omite navegaciones duplicadas cuando el `hash` de la ruta no cambia;
  // desplazamos manualmente a la sección para permitir volver a ella tras hacer scroll.
  if (route.hash === hash) {
    const target = document.querySelector(hash)
    if (target) {
      const behavior = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
        ? 'auto'
        : 'smooth'
      target.scrollIntoView({ behavior })
    }
  }
}

watch(activeHash, (hash) => {
  nextTick(() => centerElement(linkElements.get(hash)))
})

watch(locale, () => {
  nextTick(() => {
    updateOverflow()
    centerElement(linkElements.get(activeHash.value))
  })
})

onMounted(() => {
  nextTick(() => {
    updateViewportPosition()
    updateOverflow()
    centerElement(linkElements.get(activeHash.value))
  })

  window.addEventListener('scroll', scheduleViewportUpdate, { passive: true })
  window.addEventListener('resize', scheduleViewportUpdate, { passive: true })
  window.visualViewport?.addEventListener('resize', scheduleViewportUpdate, { passive: true })
  window.visualViewport?.addEventListener('scroll', scheduleViewportUpdate, { passive: true })
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', scheduleViewportUpdate)
  window.removeEventListener('resize', scheduleViewportUpdate)
  window.visualViewport?.removeEventListener('resize', scheduleViewportUpdate)
  window.visualViewport?.removeEventListener('scroll', scheduleViewportUpdate)
  if (viewportRaf !== null) {
    window.cancelAnimationFrame(viewportRaf)
  }
})
</script>

<template>
  <nav
    ref="navbarRef"
    class="navbar flex align-items-center lg:justify-content-end"
    :class="{ 'is-dark': isDark, 'is-scrolled': isScrolled }"
  >
    <button
      v-show="hasOverflow"
      type="button"
      class="nav-arrow nav-arrow-left"
      :disabled="!canScrollLeft"
      :aria-label="t('nav.scrollLeft')"
      @click="scrollStep(-1)"
    >
      <i class="pi pi-chevron-left" aria-hidden="true" />
    </button>

    <div
      ref="linksTrackRef"
      class="links flex align-items-center lg:gap-3"
      :class="maskClass"
      @scroll.passive="updateOverflow"
    >
      <RouterLink
        v-for="link in NAV_SECTIONS"
        :key="link.hash"
        :ref="(el) => setLinkRef(link.hash, el)"
        :to="{
          name: link.name,
          params: { locale: homeLocale },
          hash: link.hash,
        }"
        class="link flex align-items-center justify-content-center text-center hover-element hover-element-fit px-3 no-underline"
        :class="{ 'is-active': activeHash === link.hash }"
        @click="handleLinkClick(link.hash)"
      >
        {{ t(link.labelKey) }}
      </RouterLink>

      <div class="theme-toggle flex align-items-center justify-content-center px-3">
        <ToggleSwitch
          v-model="isDark"
          :aria-label="t('nav.toggleTheme')"
          class="theme-switch hover-element"
        >
          <template #handle="{ checked }">
            <i :class="['pi theme-switch-icon', checked ? 'pi-moon' : 'pi-sun']" />
          </template>
        </ToggleSwitch>
      </div>
    </div>

    <button
      v-show="hasOverflow"
      type="button"
      class="nav-arrow nav-arrow-right"
      :disabled="!canScrollRight"
      :aria-label="t('nav.scrollRight')"
      @click="scrollStep(1)"
    >
      <i class="pi pi-chevron-right" aria-hidden="true" />
    </button>
  </nav>
</template>

<style lang="scss" scoped>
.navbar {
  position: fixed;
  top: 1rem;
  right: 1rem;
  left: 1rem;
  z-index: $navbar-z-index;
  border: 1px solid transparent;
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  box-shadow: 0 8px 32px 0 rgba(black, 0.1);
  border-radius: 10px;
  transition:
    background-color var(--motion-duration-base) var(--motion-ease-out),
    border-color var(--motion-duration-base) var(--motion-ease-out),
    box-shadow var(--motion-duration-base) var(--motion-ease-out);

  @media (min-width: $lg) {
    &.is-scrolled {
      background-color: var(--navbar-scrolled-bg);
      border-color: var(--navbar-scrolled-border);
      box-shadow: 0 12px 32px 0 rgba(black, 0.14);
    }
  }

  .nav-arrow {
    display: none;
  }

  .link {
    position: relative;
    height: 50px;
    font-family: $font-mono;
    font-size: 0.92rem;
    font-weight: 500;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--p-primary-color);

    @media (min-width: $lg) {
      &::after {
        content: '';
        position: absolute;
        left: 0.85rem;
        right: 0.85rem;
        bottom: 0.55rem;
        height: 2px;
        border-radius: 999px;
        background-color: $primary;
        opacity: 0;
        transform: scaleX(0);
        transform-origin: center;
        transition:
          transform var(--motion-duration-fast) var(--motion-ease-out),
          opacity var(--motion-duration-fast) ease;
      }

      &:hover::after {
        opacity: 0.45;
        transform: scaleX(0.5);
      }

      &.is-active::after {
        opacity: 1;
        transform: scaleX(1);
      }
    }
  }

  .theme-toggle {
    height: 50px;

    .theme-switch {
      --p-toggleswitch-width: 3rem;
      --p-toggleswitch-height: 1.75rem;
      --p-toggleswitch-handle-size: 1.25rem;

      .theme-switch-icon {
        font-size: 0.75rem;
      }
    }
  }

  @media (max-width: calc($lg - 1px)) {
    top: 0;
    bottom: unset;
    left: 0.75rem;
    right: 0.75rem;
    margin-inline: auto;
    box-sizing: border-box;
    overflow: hidden;
    transform: translate3d(
      0,
      calc(var(--navbar-vv-bottom, 100dvh) - 100% - 1rem - env(safe-area-inset-bottom, 0px)),
      0
    );
    will-change: transform;
    width: fit-content;
    max-width: calc(100% - 1.5rem);
    padding: 0.35rem 0.45rem;
    gap: 0.15rem;
    border-radius: 9999px;
    background-color: rgba(255, 255, 255, 0.92);
    border: 1px solid rgba(15, 23, 42, 0.12);
    backdrop-filter: blur(16px);
    -webkit-backdrop-filter: blur(16px);
    box-shadow: 0 10px 30px rgba(15, 23, 42, 0.14);

    .nav-arrow {
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      width: 2rem;
      height: 2rem;
      padding: 0;
      border: none;
      border-radius: 9999px;
      background: transparent;
      color: #0f172a;
      opacity: 0.9;
      -webkit-tap-highlight-color: transparent;
      transition:
        opacity 0.2s ease,
        transform 0.15s ease;

      i {
        font-size: 0.85rem;
        font-weight: 600;
      }

      &:disabled {
        opacity: 0.28;
        pointer-events: none;
      }

      &:active {
        transform: scale(0.9);
      }
    }

    .links {
      flex: 1 1 auto;
      min-width: 0;
      gap: 0.2rem;
      overflow-x: auto;
      overflow-y: hidden;
      scroll-behavior: smooth;
      -webkit-overflow-scrolling: touch;
      scrollbar-width: none;

      &::-webkit-scrollbar {
        display: none;
      }

      &.mask-right {
        mask-image: linear-gradient(to right, #000 0%, #000 calc(100% - 28px), transparent 100%);
        -webkit-mask-image: linear-gradient(
          to right,
          #000 0%,
          #000 calc(100% - 28px),
          transparent 100%
        );
      }

      &.mask-left {
        mask-image: linear-gradient(to right, transparent 0%, #000 28px, #000 100%);
        -webkit-mask-image: linear-gradient(to right, transparent 0%, #000 28px, #000 100%);
      }

      &.mask-both {
        mask-image: linear-gradient(
          to right,
          transparent 0%,
          #000 28px,
          #000 calc(100% - 28px),
          transparent 100%
        );
        -webkit-mask-image: linear-gradient(
          to right,
          transparent 0%,
          #000 28px,
          #000 calc(100% - 28px),
          transparent 100%
        );
      }
    }

    .link {
      height: auto;
      padding: 0.55rem 0.95rem !important;
      border-radius: 9999px;
      white-space: nowrap;
      flex-shrink: 0;
      font-family: $font-mono;
      font-size: 0.74rem;
      font-weight: 600;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      color: #0f172a;
      -webkit-tap-highlight-color: transparent;
      transition:
        background-color 0.25s ease,
        color 0.25s ease;

      &.is-active {
        background-color: color-mix(in srgb, var(--p-primary-color) 14%, transparent);
        color: var(--p-primary-600, #dc2626);
      }
    }

    .theme-toggle {
      height: auto;
      padding: 0.2rem 0.45rem !important;
      flex-shrink: 0;

      .theme-switch {
        --p-toggleswitch-width: 2.6rem;
        --p-toggleswitch-height: 1.55rem;
        --p-toggleswitch-handle-size: 1.1rem;
      }
    }

    &.is-dark {
      background-color: rgba(24, 22, 26, 0.92);
      border-color: rgba(255, 255, 255, 0.12);
      box-shadow: 0 10px 32px rgba(0, 0, 0, 0.55);

      .link {
        color: #f1f5f9;

        &.is-active {
          background-color: color-mix(in srgb, var(--p-primary-400) 20%, transparent);
          color: var(--p-primary-400);
        }
      }

      .nav-arrow {
        color: #f1f5f9;
      }
    }
  }
}
</style>
