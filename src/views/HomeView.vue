<script setup>
import { watch } from 'vue'
import { useStore } from 'vuex'

import NavbarComponent from '@/components/web/partials/NavbarComponent.vue'
import FollowCursor from '@/components/web/partials/FollowCursor.vue'
import HeaderComponent from '@/components/web/home/header/HeaderComponent.vue'
import ScrollDown from '@/components/web/home/ScrollDown.vue'
import AboutMe from '@/components/web/home/AboutMe.vue'
import MyKnowledge from '@/components/web/home/MyKnowledge.vue'
import ReadMore from '@/components/web/home/ReadMore.vue'
import Experience from '@/components/web/home/Experience.vue'
import MyGithub from '@/components/web/home/MyGithub.vue'
import Footer from '@/components/web/home/Footer.vue'

const store = useStore()

watch(
  () => store.state.loaded,
  (value) => {
    if (value) {
      const loadingPanel = document.querySelector('#loading-panel')
      loadingPanel?.classList.add('loaded')

      const body = document.querySelector('body')
      body?.classList.remove('loading')
    }
  },
  { immediate: true },
)
</script>

<template>
  <div class="page-shell">
    <!-- Extra modules -->
    <FollowCursor />
    <NavbarComponent />
    <ReadMore />

    <!-- Hero -->
    <HeaderComponent />
    <ScrollDown />

    <!-- Main content -->
    <main id="main-content">
      <AboutMe />
      <MyKnowledge />
      <Experience />
      <MyGithub />
    </main>

    <!-- Footer -->
    <Footer />
  </div>
</template>

<style lang="scss" scoped>
.page-shell {
  position: relative;
  width: 100%;
  overflow-x: clip;
}
</style>
