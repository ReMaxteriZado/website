<script setup>
/**
 * AppCustomCursor
 *
 * Responsabilidad: Renderizar el cursor personalizado de doble capa (punto interior y aro
 * magnético exterior) únicamente en dispositivos con puntero fino.
 * Dependencias: `useCustomCursor` y clases globales `.hover-element*` en elementos interactivos.
 */
import { ref } from 'vue'
import { useCustomCursor } from '@/composables/useCustomCursor'

const outerRef = ref(null)
const innerRef = ref(null)

const { isEnabled } = useCustomCursor({ outerRef, innerRef })
</script>

<template>
  <template v-if="isEnabled">
    <div ref="outerRef" class="outer-cursor" aria-hidden="true"></div>
    <div ref="innerRef" class="inner-cursor" aria-hidden="true"></div>
  </template>
</template>

<style lang="scss" scoped>
.inner-cursor {
  position: fixed;
  top: 0;
  left: 0;
  width: 10px;
  height: 10px;
  border-radius: 100%;
  background-color: $primary;
  opacity: 0.8;
  pointer-events: none;
  transform: translate3d(-100px, -100px, 0) translate(-50%, -50%);
  will-change: transform;
  transition:
    width 0.3s,
    height 0.3s,
    opacity 0.3s;
  z-index: $inner-cursor-z-index;

  &.mousedown {
    width: 50px;
    height: 50px;
  }
}

.outer-cursor {
  position: fixed;
  top: 0;
  left: 0;
  box-sizing: border-box;
  width: 40px;
  height: 40px;
  border-radius: 100%;
  border: 2px solid $primary;
  pointer-events: none;
  transform: translate3d(-100px, -100px, 0) translate(-50%, -50%);
  will-change: transform, width, height;
  transition:
    transform 0.25s cubic-bezier(0.075, 0.82, 0.165, 1),
    width 0.45s cubic-bezier(0.075, 0.82, 0.165, 1),
    height 0.45s cubic-bezier(0.075, 0.82, 0.165, 1),
    border-radius 0.45s cubic-bezier(0.075, 0.82, 0.165, 1),
    background-color 0.25s ease,
    opacity 0.25s ease;
  z-index: $outer-cursor-z-index;

  &.mousedown {
    width: 50px;
    height: 50px;
  }

  &.hovering {
    background-color: $primary;
    opacity: 0.2;
    animation: blink 3s ease infinite;

    @keyframes blink {
      0%,
      100% {
        opacity: 0.2;
      }
      50% {
        opacity: 0.4;
      }
    }
  }

  &.hovering-without-bg {
    background-color: transparent;
    opacity: 1;
    animation: none;
  }
}
</style>
