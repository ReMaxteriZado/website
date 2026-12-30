<script setup>
/**
 * GithubSection
 *
 * Responsabilidad: Exhibir el código fuente real (`?raw`) de componentes destacados del propio
 * portfolio mediante paneles `CodeWindow`, con acciones para expandir/contraer y navegar al componente.
 * Dependencias: `FEATURED_COMPONENTS`, `PROFILE.repositoryUrl` y directiva global `v-tooltip`.
 */
import { onBeforeUnmount, onMounted, reactive, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import CodeWindow from '@/components/ui/CodeWindow.vue'
import { FEATURED_COMPONENTS } from '@/data/featuredComponents'
import { PROFILE } from '@/config/profile'
import { useScrollReveal } from '@/composables/useScrollReveal'

const { t } = useI18n()

const headerRef = ref(null)
const { isRevealed: isHeaderRevealed } = useScrollReveal(headerRef, {
  threshold: 0.2,
  rootMargin: '0px 0px -32px 0px',
})

const blockElements = new Map()
const revealedBlocks = reactive(
  Object.fromEntries(FEATURED_COMPONENTS.map((component) => [component.id, false])),
)
let blockObserver = null

function setBlockRef(id, el) {
  if (el) {
    blockElements.set(id, el)
  } else {
    blockElements.delete(id)
  }
}

onMounted(() => {
  const prefersReducedMotion =
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false

  if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
    FEATURED_COMPONENTS.forEach((component) => {
      revealedBlocks[component.id] = true
    })
    return
  }

  blockObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        const id = entry.target.dataset.blockId
        if (id) {
          revealedBlocks[id] = true
        }
        blockObserver?.unobserve(entry.target)
      })
    },
    { threshold: 0.08, rootMargin: '0px 0px -40px 0px' },
  )

  blockElements.forEach((el) => blockObserver.observe(el))
})

onBeforeUnmount(() => {
  if (blockObserver) {
    blockObserver.disconnect()
    blockObserver = null
  }
})

// Estado local e inmutable respecto al módulo de datos: evita mutar FEATURED_COMPONENTS
const minimizedPanels = reactive(
  Object.fromEntries(
    FEATURED_COMPONENTS.flatMap((component) =>
      component.codes.map((panel) => [`${component.id}:${panel.id}`, component.initiallyMinimized]),
    ),
  ),
)

function getPanelKey(componentId, panelId) {
  return `${componentId}:${panelId}`
}

function isPanelMinimized(componentId, panelId) {
  return Boolean(minimizedPanels[getPanelKey(componentId, panelId)])
}

function setPanelMinimized(componentId, panelId, value) {
  minimizedPanels[getPanelKey(componentId, panelId)] = value
}

function areAllPanelsMinimized(component) {
  return component.codes.every((panel) => isPanelMinimized(component.id, panel.id))
}

function toggleComponentPanels(component) {
  const nextMinimized = !areAllPanelsMinimized(component)
  component.codes.forEach((panel) => {
    setPanelMinimized(component.id, panel.id, nextMinimized)
  })
}

function scrollToTarget(selector) {
  const element = document.querySelector(selector)
  if (!element) return

  const rect = element.getBoundingClientRect()
  // Si el elemento está oculto (ej. .non-touchable-header en móvil), desplazarse al Hero
  const fallbackTarget = rect.height === 0 ? document.getElementById('header') : element
  if (!fallbackTarget) return

  window.scrollTo({
    top: fallbackTarget.getBoundingClientRect().top + window.scrollY - 20,
    behavior: 'smooth',
  })
}
</script>

<template>
  <section id="my-github" class="my-github">
    <div class="github-container container">
      <header ref="headerRef" class="github-header" :class="{ 'is-revealed': isHeaderRevealed }">
        <div class="github-header-left">
          <div class="github-eyebrow">
            <img
              src="@/assets/images/github.svg"
              alt=""
              width="14"
              height="14"
              loading="lazy"
              decoding="async"
              aria-hidden="true"
              class="eyebrow-icon"
            />
            <span>{{ t('github.eyebrow') }}</span>
          </div>

          <div class="github-title-wrap">
            <span class="title-accent-bar" aria-hidden="true"></span>
            <h2 class="github-title">{{ t('github.heading') }}</h2>
          </div>
        </div>

        <a
          :href="PROFILE.repositoryUrl"
          target="_blank"
          rel="noopener noreferrer"
          :aria-label="t('github.repoAriaLabel')"
          class="github-repo-btn hover-element hover-element-fit hover-element-without-bg"
        >
          <i class="pi pi-external-link" aria-hidden="true"></i>
          <span>{{ t('github.viewRepo') }}</span>
        </a>
      </header>

      <div class="codes-container">
        <article
          v-for="component in FEATURED_COMPONENTS"
          :key="component.id"
          :ref="(el) => setBlockRef(component.id, el)"
          :data-block-id="component.id"
          class="code-block"
          :class="{ 'is-revealed': revealedBlocks[component.id] }"
        >
          <div class="code-block-header">
            <div class="code-block-heading">
              <div class="code-block-title-row">
                <h3 class="code-block-title">{{ component.name }}</h3>
                <span v-if="component.badge" class="code-block-badge">
                  {{ component.badge }}
                </span>
              </div>
              <p class="code-block-description">
                {{ t(component.descriptionKey) }}
              </p>
            </div>

            <div class="title-actions">
              <button
                v-if="component.goToComponent"
                type="button"
                class="icon-action-btn hover-element hover-element-fit hover-element-without-bg"
                :aria-label="`${t('github.goToComponent')}: ${component.name}`"
                v-tooltip.top="{ value: t('github.goToComponent'), showDelay: 300 }"
                @click="scrollToTarget(component.goToComponent)"
              >
                <i class="pi pi-objects-column" aria-hidden="true"></i>
              </button>
              <button
                type="button"
                class="icon-action-btn hover-element hover-element-fit hover-element-without-bg"
                :aria-label="`${t('github.toggleCode')}: ${component.name}`"
                @click="toggleComponentPanels(component)"
              >
                <i
                  class="pi"
                  :class="[
                    areAllPanelsMinimized(component)
                      ? 'pi-arrow-up-right-and-arrow-down-left-from-center'
                      : 'pi-arrow-down-left-and-arrow-up-right-to-center',
                  ]"
                  aria-hidden="true"
                ></i>
              </button>
            </div>
          </div>

          <div class="code-panels-grid">
            <div
              v-for="panel in component.codes"
              :key="panel.id"
              class="code-panel-item"
              :class="{ 'is-full': panel.fullWidth }"
            >
              <CodeWindow
                :language="panel.language"
                :code="panel.code"
                :minimized="isPanelMinimized(component.id, panel.id)"
                @update:minimized="setPanelMinimized(component.id, panel.id, $event)"
              />
            </div>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<style lang="scss" scoped>
#my-github {
  padding: 9rem 0;
  overflow-x: clip;

  @media (max-width: calc($xl - 1px)), (pointer: coarse) {
    padding: 6rem 0;
  }

  @media (max-width: calc($lg - 1px)) {
    padding: 4.5rem 0;

    .container {
      padding-left: 1rem;
      padding-right: 1rem;
    }
  }

  .github-container {
    max-width: $container-max-width;
  }

  .github-header {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    gap: 1.5rem;
    margin-bottom: 2.5rem;

    @media (max-width: calc($md - 1px)) {
      flex-direction: column;
      align-items: flex-start;
      margin-bottom: 2rem;
    }

    &.is-revealed {
      .github-eyebrow,
      .github-title,
      .github-repo-btn {
        opacity: 1;
        transform: translate3d(0, 0, 0);
      }

      .title-accent-bar {
        transform: scaleY(1);
      }
    }
  }

  .github-header-left {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 1rem;
    min-width: 0;
  }

  .github-eyebrow {
    display: inline-flex;
    align-items: center;
    gap: 0.55rem;
    padding: 0.35rem 0.9rem;
    border-radius: 999px;
    background-color: var(--gh-eyebrow-bg);
    border: 1px solid var(--gh-eyebrow-border);
    font-family: $font-mono;
    font-size: 0.78rem;
    font-weight: 500;
    letter-spacing: 0.02em;
    color: var(--p-text-muted-color, #6b7280);
    opacity: 0;
    transform: translate3d(0, 10px, 0);
    transition:
      opacity var(--motion-duration-reveal) var(--motion-ease-out),
      transform var(--motion-duration-reveal) var(--motion-ease-out);

    .eyebrow-icon {
      width: 0.95rem;
      height: 0.95rem;
      flex-shrink: 0;
      opacity: 0.85;
      filter: var(--gh-eyebrow-icon-filter);
    }
  }

  .github-title-wrap {
    display: flex;
    align-items: center;
    gap: 0.9rem;

    .title-accent-bar {
      width: 3.5px;
      height: 2.65rem;
      border-radius: 999px;
      background-color: $primary;
      flex-shrink: 0;
      transform-origin: top center;
      transform: scaleY(0);
      transition: transform var(--motion-duration-reveal) var(--motion-ease-out) 60ms;

      @media (max-width: calc($sm - 1px)) {
        height: 2rem;
      }
    }

    .github-title {
      margin: 0;
      font-family: $font-display;
      font-size: clamp(2rem, 3.6vw, 2.85rem);
      font-weight: 700;
      letter-spacing: -0.025em;
      line-height: 1.1;
      color: var(--p-text-color);
      opacity: 0;
      transform: translate3d(-12px, 0, 0);
      transition:
        opacity var(--motion-duration-reveal) var(--motion-ease-out) 110ms,
        transform var(--motion-duration-reveal) var(--motion-ease-out) 110ms;
    }
  }

  .github-repo-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.65rem;
    padding: 0.9rem 1.5rem;
    border-radius: 0.15rem;
    background-color: $primary;
    color: var(--p-primary-contrast-color, #111318);
    font-family: $font-body;
    font-size: 0.9rem;
    font-weight: 700;
    letter-spacing: 0.005em;
    text-decoration: none;
    white-space: nowrap;
    flex-shrink: 0;
    opacity: 0;
    transform: translate3d(0, 10px, 0);
    transition:
      opacity var(--motion-duration-reveal) var(--motion-ease-out) 140ms,
      transform var(--motion-duration-fast) var(--motion-ease-out),
      filter var(--motion-duration-fast) ease;

    i {
      font-size: 0.92rem;
      transition: transform var(--motion-duration-fast) var(--motion-ease-out);
    }

    &:hover,
    &:focus-visible {
      outline: none;
      filter: brightness(1.06);
      transform: translateY(-2px);

      i {
        transform: translate(2px, -2px);
      }
    }

    @media (max-width: calc($sm - 1px)) {
      width: 100%;
      padding: 0.8rem 1.25rem;
      font-size: 0.85rem;
    }
  }

  .codes-container {
    width: 100%;
    min-width: 0;
    max-width: 100%;
    display: flex;
    flex-direction: column;
    gap: 1.75rem;

    .code-block {
      background-color: var(--surface-card);
      border: 1px solid var(--surface-card-border);
      border-radius: 1rem;
      padding: 1.75rem 1.85rem;
      display: flex;
      flex-direction: column;
      max-width: 100%;
      overflow: hidden;
      opacity: 0;
      transform: translate3d(0, var(--motion-distance-md), 0);
      transition:
        opacity var(--motion-duration-reveal) var(--motion-ease-out),
        transform var(--motion-duration-reveal) var(--motion-ease-out),
        border-color var(--motion-duration-fast) ease,
        background-color var(--motion-duration-fast) ease;

      &.is-revealed {
        opacity: 1;
        transform: translate3d(0, 0, 0);
      }

      @media (max-width: calc($lg - 1px)) {
        padding: 1.15rem;
      }

      &:hover {
        border-color: color-mix(in srgb, $primary 38%, var(--surface-card-border));
      }

      .code-block-header {
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        gap: 1.25rem;
        padding-bottom: 1.25rem;

        @media (max-width: calc($lg - 1px)) {
          padding-bottom: 1rem;
          margin-bottom: 1rem;
          gap: 0.85rem;
        }
      }

      .code-block-heading {
        min-width: 0;
        flex: 1;
      }

      .code-block-title-row {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 0.65rem;
        margin-bottom: 0.45rem;
      }

      .code-block-title {
        margin: 0;
        font-family: $font-mono;
        font-size: 1.2rem;
        font-weight: 600;
        letter-spacing: -0.015em;
        line-height: 1.3;
        color: var(--p-text-color);
        overflow-wrap: anywhere;

        @media (max-width: calc($sm - 1px)) {
          font-size: 1rem;
        }
      }

      .code-block-badge {
        display: inline-flex;
        align-items: center;
        padding: 0.2rem 0.6rem;
        border-radius: 0.35rem;
        font-family: $font-mono;
        font-size: 0.74rem;
        font-weight: 500;
        line-height: 1.2;
        color: var(--gh-badge-color);
        background-color: var(--gh-badge-bg);
        border: 1px solid var(--gh-badge-border);
        white-space: nowrap;
      }

      .code-block-description {
        margin: 0;
        font-size: 0.925rem;
        line-height: 1.6;
        color: var(--p-text-muted-color, #6b7280);

        @media (max-width: calc($lg - 1px)) {
          font-size: 0.865rem;
        }
      }

      .title-actions {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        flex-shrink: 0;

        .icon-action-btn {
          width: 2.25rem;
          height: 2.25rem;
          border-radius: 0.4rem;
          border: 1px solid var(--gh-action-border);
          background-color: var(--gh-action-bg);
          color: var(--gh-action-color);
          padding: 0;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          transition:
            background-color var(--motion-duration-fast) ease,
            border-color var(--motion-duration-fast) ease,
            color var(--motion-duration-fast) ease,
            transform 150ms var(--motion-ease-out);

          i {
            font-size: 0.88rem;
          }

          &:hover,
          &:focus-visible {
            outline: none;
            background-color: var(--gh-action-hover-bg);
            border-color: color-mix(in srgb, $primary 50%, var(--gh-action-border));
            color: var(--p-text-color);
          }

          &:active {
            transform: scale(0.94);
          }

          @media (max-width: calc($sm - 1px)) {
            width: 2rem;
            height: 2rem;

            i {
              font-size: 0.8rem;
            }
          }
        }
      }
    }

    .code-panels-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 1.15rem;

      @media (max-width: calc($lg - 1px)) {
        grid-template-columns: 1fr;
        gap: 0.9rem;
      }

      .code-panel-item {
        min-width: 0;

        &.is-full {
          grid-column: 1 / -1;
        }
      }
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .github-eyebrow,
    .github-title-wrap .title-accent-bar,
    .github-title-wrap .github-title,
    .github-repo-btn,
    .codes-container .code-block {
      opacity: 1;
      transform: none;
      transition: none;
    }
  }
}
</style>
