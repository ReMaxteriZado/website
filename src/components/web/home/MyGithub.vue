<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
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
    <div class="container flex flex-column align-items-center">
      <h2 class="sr-only">{{ t('github.sectionTitle') }}</h2>
      <a
        href="https://github.com/ReMaxteriZado/website"
        target="_blank"
        rel="noopener noreferrer"
        :aria-label="t('github.repoAriaLabel')"
      >
        <img
          src="@/assets/images/github.svg"
          :alt="t('github.repoLogoAlt')"
          width="120"
          height="120"
          loading="lazy"
          decoding="async"
          class="github-logo hover-element hover-element-without-bg mb-5"
        />
      </a>

      <div class="codes-container">
        <article v-for="(component, index) in componentsRef" :key="index" class="code-block mb-5">
          <div class="code-block-header">
            <div class="code-block-heading">
              <h3 class="code-block-title">{{ component.name }}</h3>
              <p class="code-block-description">
                {{ getComponentDescription(component) }}
              </p>
            </div>
            <div class="title-actions flex gap-3 align-items-center">
              <button
                v-if="component.goToComponent"
                type="button"
                class="icon-action-btn hover-element"
                :aria-label="`${t('github.goToComponent')}: ${component.name}`"
                v-tooltip.top="{ value: t('github.goToComponent'), showDelay: 300 }"
                @click="scrollTo(component.goToComponent, 500, { offset: -100 })"
              >
                <i class="pi pi-objects-column text-xs text-gray-400" aria-hidden="true"></i>
              </button>
              <button
                type="button"
                class="icon-action-btn hover-element"
                :aria-label="`${t('github.toggleCode')}: ${component.name}`"
                @click="toggleComponent(component)"
              >
                <i
                  class="pi text-xs text-gray-400"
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
          <div class="grid">
            <template v-for="(code, codeIndex) in component.codes" :key="codeIndex">
              <div :class="[code.columnWidth ? code.columnWidth : `col-12 lg:col-6`]">
                <div class="code" :class="{ 'is-minimized': code.isMinimized }">
                  <div class="flex align-items-center justify-content-between">
                    <div class="actions">
                      <div class="action action-close hover-element"></div>
                      <div
                        class="action action-minimize hover-element"
                        @click="minimize(code)"
                      ></div>
                      <div class="action action-maximize hover-element" @click="expand(code)"></div>
                    </div>
                    <div class="language text-xs text-gray-400 uppercase">
                      {{ code.language }}
                    </div>
                  </div>
                  <highlightjs :language="code.language" :code="code.code" />
                </div>
              </div>
            </template>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<style lang="scss" scoped>
#my-github {
  padding: 10rem 0;
  display: flex;
  align-items: center;
  flex-direction: column;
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

  .github-logo {
    width: 7.5rem;
    height: 7.5rem;
    transition: filter 0.3s ease;

    @media (max-width: calc($lg - 1px)) {
      width: 5.5rem;
      height: 5.5rem;
    }
  }

  .codes-container {
    width: 100%;
    min-width: 0;
    max-width: 100%;

    .code-block {
      background-color: var(--p-surface-50, #f8fafc);
      border: 1px solid var(--p-content-border-color, rgba(0, 0, 0, 0.08));
      border-radius: 1rem;
      padding: 1.75rem;
      display: flex;
      flex-direction: column;
      max-width: 100%;
      overflow: hidden;
      transition:
        border-color 0.25s ease,
        transform 0.25s ease,
        background-color 0.25s ease;

      @media (max-width: calc($lg - 1px)) {
        padding: 0.85rem;
      }

      &:hover {
        border-color: color-mix(in srgb, $primary 45%, transparent);
        transform: translateY(-3px);
      }

      .code-block-header {
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        gap: 1rem;
        margin-bottom: 1.25rem;

        @media (max-width: calc($lg - 1px)) {
          margin-bottom: 0.85rem;
        }
      }

      .code-block-heading {
        min-width: 0;
      }

      .code-block-title {
        margin: 0 0 0.5rem 0;
        font-family: $font-mono;
        font-size: 1.15rem;
        font-weight: 600;
        letter-spacing: -0.01em;
        line-height: 1.3;
        color: var(--p-text-color);
        overflow-wrap: anywhere;

        @media (max-width: calc($sm - 1px)) {
          font-size: 1rem;
        }
      }

      .code-block-description {
        margin: 0;
        font-size: 0.925rem;
        line-height: 1.65;
        color: var(--p-text-muted-color, #6b7280);

        @media (max-width: calc($lg - 1px)) {
          font-size: 0.875rem;
        }
      }

      .title-actions {
        flex-shrink: 0;

        .icon-action-btn {
          border: 0;
          padding: 0;
          background: transparent;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          cursor: none;
        }
      }
    }

    .code {
      background-color: #282c34;
      color: #abb2bf;
      padding: 1rem;
      border-radius: 0.5rem;
      overflow: hidden;
      min-width: 0;
      max-width: 100%;

      @media (max-width: calc($lg - 1px)) {
        padding: 0.6rem;
      }

      .actions {
        display: flex;
        gap: 0.5rem;

        .action {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 0.75rem;
          height: 0.75rem;
          border-radius: 50%;

          &.action-close {
            background-color: #e06c75;
          }

          &.action-minimize {
            background-color: #e5c07b;
          }

          &.action-maximize {
            background-color: #98c379;
          }
        }
      }

      .language {
        font-family: $font-mono;
        letter-spacing: 0.08em;
      }

      :deep(pre) {
        border-radius: 0.5rem;
        margin: 0;
        margin-top: 1rem;

        @media (max-width: calc($lg - 1px)) {
          margin-top: 0.6rem;
        }

        code {
          height: 20rem;
          font-family: $font-mono;

          @media (max-width: calc($lg - 1px)) {
            padding: 0.65rem;
            font-size: 0.8rem;
          }
        }
      }

      &.is-minimized {
        :deep(pre) {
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
    .github-logo {
      filter: invert(1);
    }

    .codes-container .code-block {
      background-color: rgba(255, 255, 255, 0.025);
      border-color: rgba(255, 255, 255, 0.08);
    }
  }
}
</style>
