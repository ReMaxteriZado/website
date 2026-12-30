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
      <LinkedinBadge />
      <div aria-hidden="true">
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
  }

  .touchable-header {
    display: none;
    height: 100%;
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
