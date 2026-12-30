<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import SectionTitle from '@/components/ui/SectionTitle.vue'
import AboutHighlightIcon from '@/components/sections/about/AboutHighlightIcon.vue'

const { t, tm } = useI18n()

const paragraphs = computed(() => tm('home.aboutParagraphs'))
const highlights = computed(() => tm('home.aboutKnowledge'))
</script>

<template>
  <section id="about-me" class="about-me section-alt-bg">
    <div class="container">
      <div class="grid grid-nogutter align-items-center">
        <div class="col-12 lg:col-6 lg:pr-5">
          <SectionTitle :title="t('home.aboutTitle')" />
          <div class="about-me-content mt-5">
            <p v-for="(paragraph, index) in paragraphs" :key="index">{{ paragraph }}</p>
          </div>
        </div>
        <div class="col-12 lg:col-6 mt-5 lg:mt-0 lg:pl-4">
          <div class="knowledge-grid">
            <div v-for="(item, index) in highlights" :key="index" class="knowledge-card">
              <div class="knowledge-icon" aria-hidden="true">
                <AboutHighlightIcon :name="item.icon" />
              </div>
              <h3 class="knowledge-title">{{ item.title }}</h3>
              <p class="knowledge-description">{{ item.description }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style lang="scss" scoped>
.about-me {
  padding: 15rem 0;

  @media (max-width: calc($xl - 1px)), (pointer: coarse) {
    padding: 7rem 0;
  }

  @media (max-width: calc($lg - 1px)) {
    padding: 4.5rem 0;
  }

  .about-me-content {
    font-size: 1.5rem;
    line-height: 2.4rem;

    @media (max-width: calc($lg - 1px)) {
      font-size: 1rem;
      line-height: 1.75rem;
    }

    p {
      display: block;
      margin: 0 0 1.25rem 0;
    }
  }

  .knowledge-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 1.25rem;

    @media (max-width: calc($sm - 1px)) {
      grid-template-columns: 1fr;
    }
  }

  .knowledge-card {
    background-color: var(--surface-card);
    border: 1px solid var(--surface-card-border-subtle);
    border-radius: 1rem;
    padding: 2rem 1.75rem;
    display: flex;
    flex-direction: column;
    transition:
      border-color 0.25s ease,
      transform 0.25s ease,
      background-color 0.25s ease;

    &:hover {
      border-color: color-mix(in srgb, $primary 45%, transparent);
      transform: translateY(-2px);
    }

    .knowledge-icon {
      color: $primary;
      width: 1.85rem;
      height: 1.85rem;
      margin-bottom: 1.25rem;
      display: flex;
      align-items: center;
      justify-content: center;

      :deep(svg) {
        width: 100%;
        height: 100%;
      }
    }

    .knowledge-title {
      font-family: $font-display;
      font-size: 1.35rem;
      font-weight: 600;
      letter-spacing: -0.01em;
      color: var(--p-text-color);
      margin: 0 0 0.85rem 0;
      line-height: 1.3;

      @media (max-width: calc($lg - 1px)) {
        font-size: 1.15rem;
      }
    }

    .knowledge-description {
      font-size: 0.95rem;
      line-height: 1.65;
      color: var(--p-text-muted-color, #9ca3af);
      margin: 0;

      @media (max-width: calc($lg - 1px)) {
        font-size: 0.875rem;
      }
    }
  }
}
</style>
