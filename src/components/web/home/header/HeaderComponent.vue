<script setup>
import { useI18n } from 'vue-i18n'
import GoLinkedin from '@/components/web/home/header/GoLinkedin.vue'
import TouchableWords from '@/components/web/home/header/TouchableWords.vue'
import NonTouchableWords from '@/components/web/home/header/NonTouchableWords.vue'
import ParticlesAnimation from '@/components/web/home/header/ParticlesAnimation.vue'

const { t } = useI18n()
</script>

<template>
  <header id="header">
    <h1 class="sr-only">{{ t('header.h1') }}</h1>
    <ParticlesAnimation id="header-particles-js" />

    <div class="non-touchable-header flex-column justify-content-center pl-5">
      <GoLinkedin />
      <div aria-hidden="true">
        <NonTouchableWords />
      </div>
    </div>

    <div class="touchable-header flex-column justify-content-center lg:pl-5">
      <TouchableWords />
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
