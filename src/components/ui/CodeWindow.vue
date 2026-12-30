<script setup>
/**
 * CodeWindow
 *
 * Responsabilidad: Panel reutilizable con estética de ventana de editor para mostrar código
 * resaltado con Highlight.js y permitir minimizarlo/expandirlo de forma accesible.
 *
 * Props:
 * - `language` (String, required): Lenguaje registrado en Highlight.js (`html`, `scss`, `javascript`).
 * - `code` (String, required): Bloque de código fuente a renderizar.
 * - `minimized` (Boolean, default: false): Estado controlado (v-model:minimized).
 *
 * Emits:
 * - `update:minimized(boolean)`: Solicita cambiar el estado minimizado del panel.
 */
import { ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'

const props = defineProps({
  language: {
    type: String,
    required: true,
  },
  code: {
    type: String,
    required: true,
  },
  minimized: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['update:minimized'])
const { t } = useI18n()

// Diferir el coloreado de Highlight.js hasta que el panel sea visible al menos una vez
const hasBeenExpanded = ref(!props.minimized)

watch(
  () => props.minimized,
  (isMin) => {
    if (!isMin) {
      hasBeenExpanded.value = true
    }
  },
)
</script>

<template>
  <div class="code" :class="{ 'is-minimized': minimized }">
    <div class="code-window-bar">
      <div class="actions">
        <span class="action action-close" aria-hidden="true"></span>
        <button
          type="button"
          class="action action-minimize hover-element"
          :aria-label="`${t('github.minimizePanel')} (${language})`"
          @click="emit('update:minimized', true)"
        ></button>
        <button
          type="button"
          class="action action-maximize hover-element"
          :aria-label="`${t('github.expandPanel')} (${language})`"
          @click="emit('update:minimized', false)"
        ></button>
      </div>
      <div class="language" :class="`lang-${language}`">
        {{ language }}
      </div>
    </div>
    <div v-if="hasBeenExpanded" v-show="!minimized" class="code-body">
      <highlightjs :language="language" :code="code" />
    </div>
  </div>
</template>

<style lang="scss" scoped>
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
      padding: 0;
      border: 0;
      border-radius: 50%;
      transition: opacity 0.2s ease;

      &.action-close {
        background-color: #ef7d7d;
        opacity: 0.7;
      }

      &.action-minimize {
        background-color: #f3c488;
      }

      &.action-maximize {
        background-color: #6ee7b7;
      }

      &:hover {
        opacity: 0.85;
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
  }
}
</style>
