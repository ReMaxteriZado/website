<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import ToggleSwitch from 'primevue/toggleswitch'
import { useTheme } from '@/composables/useTheme'

const route = useRoute()
const { t, locale } = useI18n()
const { isDark } = useTheme()

const links = [
  { name: 'Home', hash: '#header', label: 'nav.home' },
  { name: 'Home', hash: '#about-me', label: 'nav.about' },
  { name: 'Home', hash: '#my-knowledge', label: 'nav.knowledge' },
  { name: 'Home', hash: '#experience', label: 'nav.experience' },
]

const homeLocale = computed(() => route.params.locale || 'es')
const activeHash = ref(route.hash || '#header')

const navbarRef = ref(null)
const linksTrackRef = ref(null)
const linkEls = new Map()
const canScrollLeft = ref(false)
const canScrollRight = ref(false)

const hasOverflow = computed(() => canScrollLeft.value || canScrollRight.value)
const maskClass = computed(() => {
  if (canScrollLeft.value && canScrollRight.value) return 'mask-both'
  if (canScrollLeft.value) return 'mask-left'
  if (canScrollRight.value) return 'mask-right'
  return ''
})

let resizeObserver = null
let scrollRaf = null
let viewportRaf = null
let manualNavUntil = 0

function updateViewportPosition() {
  const navEl = navbarRef.value
  if (!navEl) return

  const vv = window.visualViewport
  const viewportBottom = vv ? Math.floor(vv.offsetTop + vv.height) : window.innerHeight
  navEl.style.setProperty('--navbar-vv-bottom', `${viewportBottom}px`)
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
    linkEls.set(hash, domEl)
  } else {
    linkEls.delete(hash)
  }
}

function updateScrollButtons() {
  const el = linksTrackRef.value
  if (!el) return
  const threshold = 2
  canScrollLeft.value = el.scrollLeft > threshold
  canScrollRight.value = el.scrollLeft + el.clientWidth < el.scrollWidth - threshold
}

function scrollTrack(direction) {
  const el = linksTrackRef.value
  if (!el) return
  const step = Math.max(140, el.clientWidth * 0.6)
  el.scrollBy({
    left: direction * step,
    behavior: 'smooth',
  })
}

function centerActiveLink(hash) {
  const container = linksTrackRef.value
  const targetEl = linkEls.get(hash)
  if (!container || !targetEl) return
  if (container.scrollWidth <= container.clientWidth) return

  const targetCenter = targetEl.offsetLeft + targetEl.offsetWidth / 2
  const nextScrollLeft = targetCenter - container.clientWidth / 2
  container.scrollTo({
    left: Math.max(0, nextScrollLeft),
    behavior: 'smooth',
  })
}

function handleLinkClick(hash) {
  activeHash.value = hash
  manualNavUntil = Date.now() + 750
  centerActiveLink(hash)
}

function updateActiveSectionFromScroll() {
  if (Date.now() < manualNavUntil) return

  const offset = window.innerHeight * 0.35
  let currentHash = links[0].hash

  for (const link of links) {
    const section = document.querySelector(link.hash)
    if (!section) continue
    const rect = section.getBoundingClientRect()
    if (rect.top <= offset) {
      currentHash = link.hash
    }
  }

  if (activeHash.value !== currentHash) {
    activeHash.value = currentHash
  }
}

function onWindowScroll() {
  if (scrollRaf !== null) return
  scrollRaf = window.requestAnimationFrame(() => {
    scrollRaf = null
    updateActiveSectionFromScroll()
    updateViewportPosition()
  })
}

watch(
  () => route.hash,
  (newHash) => {
    if (newHash && links.some((link) => link.hash === newHash)) {
      activeHash.value = newHash
      manualNavUntil = Date.now() + 750
    }
  },
)

watch(activeHash, (hash) => {
  nextTick(() => centerActiveLink(hash))
})

watch(locale, () => {
  nextTick(() => {
    updateScrollButtons()
    centerActiveLink(activeHash.value)
  })
})

onMounted(() => {
  nextTick(() => {
    updateViewportPosition()
    updateScrollButtons()
    updateActiveSectionFromScroll()
    centerActiveLink(activeHash.value)
  })

  window.addEventListener('scroll', onWindowScroll, { passive: true })
  window.addEventListener('resize', updateScrollButtons, { passive: true })
  window.addEventListener('resize', scheduleViewportUpdate, { passive: true })
  window.visualViewport?.addEventListener('resize', scheduleViewportUpdate, { passive: true })
  window.visualViewport?.addEventListener('scroll', scheduleViewportUpdate, { passive: true })

  if (typeof ResizeObserver !== 'undefined' && linksTrackRef.value) {
    resizeObserver = new ResizeObserver(() => {
      updateScrollButtons()
    })
    resizeObserver.observe(linksTrackRef.value)
  }
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onWindowScroll)
  window.removeEventListener('resize', updateScrollButtons)
  window.removeEventListener('resize', scheduleViewportUpdate)
  window.visualViewport?.removeEventListener('resize', scheduleViewportUpdate)
  window.visualViewport?.removeEventListener('scroll', scheduleViewportUpdate)
  if (resizeObserver) {
    resizeObserver.disconnect()
  }
  if (scrollRaf !== null) {
    window.cancelAnimationFrame(scrollRaf)
  }
  if (viewportRaf !== null) {
    window.cancelAnimationFrame(viewportRaf)
  }
})
</script>

<template>
  <nav
    ref="navbarRef"
    class="navbar flex align-items-center lg:justify-content-end"
    :class="{ 'is-dark': isDark }"
  >
    <button
      v-show="hasOverflow"
      type="button"
      class="nav-arrow nav-arrow-left"
      :disabled="!canScrollLeft"
      :aria-label="t('nav.scrollLeft')"
      @click="scrollTrack(-1)"
    >
      <i class="pi pi-chevron-left" aria-hidden="true" />
    </button>

    <div
      ref="linksTrackRef"
      class="links flex align-items-center lg:gap-3"
      :class="maskClass"
      @scroll.passive="updateScrollButtons"
    >
      <RouterLink
        v-for="link in links"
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
        {{ t(link.label) }}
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
      @click="scrollTrack(1)"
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
  backdrop-filter: blur(12px);
  box-shadow: 0 8px 32px 0 rgba(black, 0.1);
  border-radius: 10px;

  .nav-arrow {
    display: none;
  }

  .link {
    height: 50px;
    font-family: $font-mono;
    font-size: 0.92rem;
    font-weight: 500;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--p-primary-color);
  }

  .theme-toggle {
    height: 50px;

    .theme-switch {
      --p-toggleswitch-width: 3rem;
      --p-toggleswitch-height: 1.75rem;
      --p-toggleswitch-handle-size: 1.25rem;

      :deep(.p-toggleswitch-input) {
        cursor: none;
      }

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
