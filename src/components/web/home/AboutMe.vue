<script setup>
import { useI18n } from 'vue-i18n'
import SectionTitle from '@/components/web/partials/SectionTitle.vue'

const { t } = useI18n()

const knowledgeSection = [
  {
    icon: 'cube',
    title: 'home.aboutKnowledge[0].title',
    description: 'home.aboutKnowledge[0].description',
  },
  {
    icon: 'responsive',
    title: 'home.aboutKnowledge[1].title',
    description: 'home.aboutKnowledge[1].description',
  },
  {
    icon: 'motion',
    title: 'home.aboutKnowledge[2].title',
    description: 'home.aboutKnowledge[2].description',
  },
  {
    icon: 'code',
    title: 'home.aboutKnowledge[3].title',
    description: 'home.aboutKnowledge[3].description',
  },
]
</script>

<template>
  <section id="about-me" class="about-me section-alt-bg">
    <div class="container">
      <div class="grid grid-nogutter align-items-center">
        <div class="col-12 lg:col-6 lg:pr-5">
          <SectionTitle :title="t('home.aboutTitle')" />
          <div class="about-me-content mt-5">
            <p>{{ t('home.aboutParagraphs[0]') }}</p>
            <p>{{ t('home.aboutParagraphs[1]') }}</p>
          </div>
        </div>
        <div class="col-12 lg:col-6 mt-5 lg:mt-0 lg:pl-4">
          <div class="knowledge-grid">
            <div v-for="(item, index) in knowledgeSection" :key="index" class="knowledge-card">
              <div class="knowledge-icon" aria-hidden="true">
                <svg
                  v-if="item.icon === 'cube'"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <path
                    d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"
                  />
                  <path d="m3.3 7 8.7 5 8.7-5" />
                  <path d="M12 22V12" />
                </svg>
                <svg
                  v-else-if="item.icon === 'responsive'"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <path d="M18 8V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h8" />
                  <path d="M10 19v-3.96 3.15" />
                  <path d="M7 19h5" />
                  <rect width="6" height="10" x="16" y="12" rx="2" />
                </svg>
                <svg
                  v-else-if="item.icon === 'motion'"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <circle cx="9.5" cy="14.5" r="5" />
                  <circle cx="12" cy="12" r="5" />
                  <circle cx="14.5" cy="9.5" r="5" />
                </svg>
                <svg
                  v-else
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <polyline points="16 18 22 12 16 6" />
                  <polyline points="8 6 2 12 8 18" />
                </svg>
              </div>
              <h3 class="knowledge-title">{{ t(item.title) }}</h3>
              <p class="knowledge-description">{{ t(item.description) }}</p>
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
    background-color: var(--p-surface-50, #f8fafc);
    border: 1px solid var(--p-content-border-color, rgba(0, 0, 0, 0.08));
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

      svg {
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

<style lang="scss">
.app-dark {
  #about-me {
    .knowledge-card {
      background-color: rgba(255, 255, 255, 0.03);
      border-color: rgba(255, 255, 255, 0.08);
    }
  }
}
</style>
