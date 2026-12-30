<script setup>
import { ref } from 'vue'
import { useScrollReveal } from '@/composables/useScrollReveal'

defineProps({
  title: {
    type: String,
    default: '',
  },
  tag: {
    type: String,
    default: 'h2',
  },
})

const titleRef = ref(null)
const { isRevealed } = useScrollReveal(titleRef, {
  threshold: 0.2,
  rootMargin: '0px 0px -32px 0px',
})
</script>

<template>
  <div ref="titleRef" class="section-title" :class="{ 'is-revealed': isRevealed }">
    <span class="vertical-line" aria-hidden="true"></span>
    <component :is="tag" class="title">
      <slot>{{ title }}</slot>
    </component>
  </div>
</template>

<style lang="scss" scoped>
.section-title {
  display: flex;
  align-items: center;
  gap: 1rem;
  position: relative;

  .vertical-line {
    width: 8px;
    height: 5rem;
    flex-shrink: 0;
    z-index: 1;
    background-color: $primary;
    transform-origin: top center;
    transform: scaleY(0);
    transition: transform var(--motion-duration-reveal) var(--motion-ease-out);

    @media (max-width: calc($sm - 1px)) {
      width: 6px;
      height: 3.25rem;
    }
  }

  .title {
    margin: 0;
    font-family: $font-display;
    font-size: 4rem;
    font-weight: 700;
    letter-spacing: -0.02em;
    line-height: 1.1;
    color: var(--p-text-color);
    min-width: 0;
    overflow-wrap: break-word;
    opacity: 0;
    transform: translate3d(-12px, 0, 0);
    transition:
      opacity var(--motion-duration-reveal) var(--motion-ease-out) 90ms,
      transform var(--motion-duration-reveal) var(--motion-ease-out) 90ms;

    @media (max-width: calc($sm - 1px)) {
      font-size: clamp(1.9rem, 8.5vw, 2.5rem);
    }
  }

  &.is-revealed {
    .vertical-line {
      transform: scaleY(1);
    }

    .title {
      opacity: 1;
      transform: translate3d(0, 0, 0);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .vertical-line {
      transform: none;
      transition: none;
    }

    .title {
      opacity: 1;
      transform: none;
      transition: none;
    }
  }
}
</style>
