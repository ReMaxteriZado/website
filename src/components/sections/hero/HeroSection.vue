<script setup>
import { useI18n } from 'vue-i18n'
import LinkedinBadge from '@/components/sections/hero/LinkedinBadge.vue'
import HeroTouchWords from '@/components/sections/hero/HeroTouchWords.vue'
import HeroPaintableWords from '@/components/sections/hero/HeroPaintableWords.vue'
import ParticlesCanvas from '@/components/ui/ParticlesCanvas.vue'

const { t } = useI18n()
</script>

<template>
  <header id="header">
    <h1 class="sr-only">{{ t('header.h1') }}</h1>
    <ParticlesCanvas id="header-particles-js" />

    <div class="non-touchable-header flex-column justify-content-center pl-5">
      <div class="hero-badge-entrance">
        <LinkedinBadge />
      </div>
      <div class="hero-words-reveal" aria-hidden="true">
        <HeroPaintableWords />
      </div>
    </div>

    <div class="touchable-header flex-column justify-content-center lg:pl-5">
      <HeroTouchWords />
    </div>
  </header>
</template>

<style lang="scss" scoped>
header {
  position: relative;
  height: 100vh;
  background-color: black;
  overflow: hidden;

  .non-touchable-header {
    display: flex;
    height: 100%;

    .hero-badge-entrance {
      animation: heroFadeUp 520ms var(--motion-ease-out) 120ms both;
    }

    // Usa clip-path + opacity sin transform para mantener intacto el bounding box de los `<canvas>`
    .hero-words-reveal {
      animation: heroClipReveal 620ms var(--motion-ease-out) 180ms both;
    }
  }

  .touchable-header {
    display: none;
    height: 100%;
  }

  @keyframes heroFadeUp {
    from {
      opacity: 0;
      transform: translate3d(0, 10px, 0);
    }

    to {
      opacity: 1;
      transform: translate3d(0, 0, 0);
    }
  }

  @keyframes heroClipReveal {
    from {
      opacity: 0;
      clip-path: inset(0 0 100% 0);
    }

    to {
      opacity: 1;
      clip-path: inset(0 0 0% 0);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .non-touchable-header {
      .hero-badge-entrance,
      .hero-words-reveal {
        animation: none;
      }
    }
  }

  @media (pointer: coarse) {
    .non-touchable-header {
      display: none;
    }

    .touchable-header {
      display: flex;
    }
  }
}
</style>
