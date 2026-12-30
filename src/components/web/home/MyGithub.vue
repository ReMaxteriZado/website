<script setup>
import { onMounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import components from '@/assets/data/components.js'

const { t } = useI18n()
const componentsRef = ref(components)

function getComponentDescription(component) {
  return t(component.descriptionKey)
}

function everyCodeIsMinimized(component) {
  return component.codes.every((code) => code.isMinimized)
}

function toggleComponent(component) {
  const shouldMinimize = !everyCodeIsMinimized(component)
  component.codes.forEach((code) => {
    code.isMinimized = shouldMinimize
  })
}

function minimize(code) {
  code.isMinimized = true
}

function expand(code) {
  code.isMinimized = false
}

function scrollTo(selector) {
  const element = document.querySelector(selector)
  if (!element) return

  window.scrollTo({
    top: element.getBoundingClientRect().top + window.pageYOffset - 20,
    behavior: 'smooth',
  })
}

onMounted(() => {
  componentsRef.value.forEach((component, index) => {
    if (index > 0) {
      component.codes.forEach((code) => {
        code.isMinimized = true
      })
    }
  })
})
</script>

<template>
  <section id="my-github" class="my-github">
    <div class="github-container container">
      <header class="github-header">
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
          href="https://github.com/ReMaxteriZado/website"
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
        <article v-for="(component, index) in componentsRef" :key="index" class="code-block">
          <div class="code-block-header">
            <div class="code-block-heading">
              <div class="code-block-title-row">
                <h3 class="code-block-title">{{ component.name }}</h3>
                <span v-if="component.badge" class="code-block-badge">
                  {{ component.badge }}
                </span>
              </div>
              <p class="code-block-description">
                {{ getComponentDescription(component) }}
              </p>
            </div>

            <div class="title-actions">
              <button
                v-if="component.goToComponent"
                type="button"
                class="icon-action-btn hover-element hover-element-fit hover-element-without-bg"
                :aria-label="`${t('github.goToComponent')}: ${component.name}`"
                v-tooltip.top="{ value: t('github.goToComponent'), showDelay: 300 }"
                @click="scrollTo(component.goToComponent)"
              >
                <i class="pi pi-objects-column" aria-hidden="true"></i>
              </button>
              <button
                type="button"
                class="icon-action-btn hover-element hover-element-fit hover-element-without-bg"
                :aria-label="`${t('github.toggleCode')}: ${component.name}`"
                @click="toggleComponent(component)"
              >
                <i
                  class="pi"
                  :class="[
                    everyCodeIsMinimized(component)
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
              v-for="(code, codeIndex) in component.codes"
              :key="codeIndex"
              class="code-panel-item"
              :class="{ 'is-full': code.columnWidth === 'col-12' }"
            >
              <div class="code" :class="{ 'is-minimized': code.isMinimized }">
                <div class="code-window-bar">
                  <div class="actions">
                    <div class="action action-close hover-element"></div>
                    <div
                      class="action action-minimize hover-element"
                      @click="minimize(code)"
                    ></div>
                    <div class="action action-maximize hover-element" @click="expand(code)"></div>
                  </div>
                  <div class="language" :class="`lang-${code.language}`">
                    {{ code.language }}
                  </div>
                </div>
                <div class="code-body">
                  <highlightjs :language="code.language" :code="code.code" />
                </div>
              </div>
            </div>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<style lang="scss" scoped>
#my-github {
  --gh-eyebrow-bg: rgba(15, 23, 42, 0.04);
  --gh-eyebrow-border: rgba(15, 23, 42, 0.14);
  --gh-card-bg: var(--p-surface-50, #f8fafc);
  --gh-card-border: rgba(15, 23, 42, 0.12);
  --gh-card-divider: rgba(15, 23, 42, 0.08);
  --gh-badge-color: #059669;
  --gh-badge-bg: rgba(5, 150, 105, 0.08);
  --gh-badge-border: rgba(5, 150, 105, 0.3);
  --gh-action-bg: rgba(15, 23, 42, 0.04);
  --gh-action-border: rgba(15, 23, 42, 0.14);
  --gh-action-color: var(--p-text-muted-color, #4b5563);
  --gh-action-hover-bg: rgba(15, 23, 42, 0.08);
  --gh-window-border: rgba(15, 23, 42, 0.16);
  --gh-window-bar-bg: #1e222b;
  --gh-window-bar-border: rgba(255, 255, 255, 0.08);
  --gh-window-body-bg: #111318;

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
    max-width: 1580px;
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

    .eyebrow-icon {
      width: 0.95rem;
      height: 0.95rem;
      flex-shrink: 0;
      opacity: 0.85;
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
    transition:
      opacity 0.2s ease,
      transform 0.2s ease,
      filter 0.2s ease;

    i {
      font-size: 0.92rem;
    }

    &:hover,
    &:focus-visible {
      outline: none;
      filter: brightness(1.06);
      transform: translateY(-2px);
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
      background-color: var(--gh-card-bg);
      border: 1px solid var(--gh-card-border);
      border-radius: 1rem;
      padding: 1.75rem 1.85rem;
      display: flex;
      flex-direction: column;
      max-width: 100%;
      overflow: hidden;
      transition:
        border-color 0.25s ease,
        background-color 0.25s ease;

      @media (max-width: calc($lg - 1px)) {
        padding: 1.15rem;
      }

      &:hover {
        border-color: color-mix(in srgb, $primary 38%, var(--gh-card-border));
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
          cursor: none;
          transition:
            background-color 0.2s ease,
            border-color 0.2s ease,
            color 0.2s ease;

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

    .code {
      background-color: var(--gh-window-body-bg);
      border: 1px solid var(--gh-window-border);
      border-radius: 0.65rem;
      overflow: hidden;
      min-width: 0;
      max-width: 100%;

      .code-window-bar {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 0.7rem 1rem;
        background-color: var(--gh-window-bar-bg);
        border-bottom: 1px solid var(--gh-window-bar-border);

        @media (max-width: calc($lg - 1px)) {
          padding: 0.6rem 0.85rem;
        }
      }

      .actions {
        display: flex;
        align-items: center;
        gap: 0.45rem;

        .action {
          width: 0.68rem;
          height: 0.68rem;
          border-radius: 50%;
          transition: opacity 0.2s ease;

          &.action-close {
            background-color: #ef7d7d;
          }

          &.action-minimize {
            background-color: #f3c488;
          }

          &.action-maximize {
            background-color: #6ee7b7;
          }

          &:hover {
            opacity: 0.8;
          }
        }
      }

      .language {
        font-family: $font-mono;
        font-size: 0.74rem;
        font-weight: 500;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        color: #9ca3af;

        &.lang-html {
          color: #e2b09c;
        }

        &.lang-scss {
          color: #a8b0bd;
        }

        &.lang-javascript {
          color: #5eead4;
        }
      }

      .code-body {
        background-color: var(--gh-window-body-bg);
      }

      :deep(pre) {
        margin: 0;
        border-radius: 0;
        background: transparent;

        code {
          display: block;
          height: 20rem;
          padding: 1.15rem 1.25rem;
          background: transparent;
          font-family: $font-mono;
          font-size: 0.83rem;
          line-height: 1.65;
          overflow: auto;

          @media (max-width: calc($lg - 1px)) {
            padding: 0.85rem;
            font-size: 0.78rem;
          }
        }
      }

      &.is-minimized {
        .code-window-bar {
          border-bottom: 0;
        }

        .code-body {
          display: none;
        }
      }
    }
  }
}
</style>

<style lang="scss">
.app-dark {
  #my-github {
    --gh-eyebrow-bg: rgba(255, 255, 255, 0.03);
    --gh-eyebrow-border: rgba(255, 255, 255, 0.12);
    --gh-card-bg: rgba(255, 255, 255, 0.03);
    --gh-card-border: rgba(255, 255, 255, 0.1);
    --gh-card-divider: rgba(255, 255, 255, 0.08);
    --gh-badge-color: #34d399;
    --gh-badge-bg: rgba(52, 211, 153, 0.08);
    --gh-badge-border: rgba(52, 211, 153, 0.28);
    --gh-action-bg: rgba(255, 255, 255, 0.04);
    --gh-action-border: rgba(255, 255, 255, 0.12);
    --gh-action-color: #d1d5db;
    --gh-action-hover-bg: rgba(255, 255, 255, 0.09);
    --gh-window-border: rgba(255, 255, 255, 0.1);
    --gh-window-bar-bg: rgba(255, 255, 255, 0.04);
    --gh-window-bar-border: rgba(255, 255, 255, 0.08);
    --gh-window-body-bg: #0c0e13;

    .github-eyebrow .eyebrow-icon {
      filter: invert(1);
    }
  }
}
</style>
