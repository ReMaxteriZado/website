<script setup>
import AppNavbar from '@/components/layout/AppNavbar.vue'
import AppCustomCursor from '@/components/layout/AppCustomCursor.vue'
import AppFooter from '@/components/layout/AppFooter.vue'
import DetailModal from '@/components/ui/DetailModal.vue'
import HeroSection from '@/components/sections/hero/HeroSection.vue'
import HeroScrollIndicator from '@/components/sections/hero/HeroScrollIndicator.vue'
import AboutSection from '@/components/sections/about/AboutSection.vue'
import KnowledgeSection from '@/components/sections/knowledge/KnowledgeSection.vue'
import ExperienceSection from '@/components/sections/experience/ExperienceSection.vue'
import GithubSection from '@/components/sections/github/GithubSection.vue'
</script>

<template>
  <div class="page-shell">
    <!-- Global layout & overlays -->
    <AppCustomCursor />
    <AppNavbar />
    <DetailModal />

    <!-- Hero -->
    <HeroSection />
    <HeroScrollIndicator />

    <!-- Main content -->
    <main id="main-content">
      <AboutSection />
      <KnowledgeSection />
      <ExperienceSection />
      <GithubSection />
    </main>

    <!-- Footer -->
    <AppFooter />
  </div>
</template>

<style lang="scss" scoped>
.page-shell {
  position: relative;
  width: 100%;
  overflow-x: clip;
}
</style>
