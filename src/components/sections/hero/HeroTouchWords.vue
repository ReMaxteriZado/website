<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import LinkedinBadge from '@/components/sections/hero/LinkedinBadge.vue'

const { tm } = useI18n()
const words = computed(() => tm('header.words'))
</script>

<template>
  <div class="words-container">
    <div class="words-wrapper" aria-hidden="true">
      <div v-for="(word, index) in words" :key="index" class="word">{{ word }}</div>
    </div>
    <LinkedinBadge />
  </div>
</template>

<style lang="scss" scoped>
.words-container {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2rem;
  width: 100%;
  z-index: $touchable-words-z-index;
  text-shadow: 0px 0px 12px rgba(0, 0, 0, 0.2);

  .words-wrapper {
    writing-mode: vertical-rl;
    transform: rotate(180deg);
    display: flex;
    flex-direction: column;
    align-items: flex-start;
  }

  .word {
    font-family: $font-display;
    font-size: 5rem;
    font-weight: 700;
    letter-spacing: -0.02em;
    line-height: 1.05;
    color: white;
    animation: touchWordReveal 580ms var(--motion-ease-out) 140ms both;

    &:nth-child(2) {
      animation-delay: 240ms;
    }
  }

  :deep(.linkedin-element) {
    margin-bottom: 0 !important;
    animation: touchBadgeReveal 500ms var(--motion-ease-out) 300ms both;
  }

  @keyframes touchWordReveal {
    from {
      opacity: 0;
      clip-path: inset(0 0 100% 0);
    }

    to {
      opacity: 1;
      clip-path: inset(0 0 0% 0);
    }
  }

  @keyframes touchBadgeReveal {
    from {
      opacity: 0;
      transform: translate3d(0, 10px, 0);
    }

    to {
      opacity: 1;
      transform: translate3d(0, 0, 0);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .word,
    :deep(.linkedin-element) {
      animation: none;
    }
  }
}

@media (min-width: $md) and (max-width: calc($lg - 1px)) {
  .words-container {
    .word {
      font-size: 6rem;
    }
  }
}

@media (min-width: $lg) {
  .words-container {
    align-items: flex-start;
    gap: 1.5rem;

    .words-wrapper {
      writing-mode: horizontal-tb;
      transform: none;
    }

    .word {
      font-size: clamp(5.5rem, 11vw, 9.5rem);
      line-height: 1.05;
    }
  }
}
</style>
