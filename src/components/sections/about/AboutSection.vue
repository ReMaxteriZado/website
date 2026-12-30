<script setup>
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import SectionTitle from '@/components/ui/SectionTitle.vue'
import AboutHighlightIcon from '@/components/sections/about/AboutHighlightIcon.vue'
import { useScrollReveal } from '@/composables/useScrollReveal'

const { t, tm } = useI18n()

const sectionRef = ref(null)
const { isRevealed } = useScrollReveal(sectionRef, { threshold: 0.12 })

const paragraphs = computed(() => tm('home.aboutParagraphs'))
const highlights = computed(() => tm('home.aboutKnowledge'))
</script>

<template>
  <section
    id="about-me"
    ref="sectionRef"
    class="about-me section-alt-bg"
    :class="{ 'is-revealed': isRevealed }"
  >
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
            <div
              v-for="(item, index) in highlights"
              :key="index"
              class="knowledge-card"
              :style="{ '--reveal-delay': `${110 + index * 65}ms` }"
            >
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
    opacity: 0;
    transform: translate3d(0, var(--motion-distance-sm), 0);
    transition:
      opacity var(--motion-duration-reveal) var(--motion-ease-out) 110ms,
      transform var(--motion-duration-reveal) var(--motion-ease-out) 110ms;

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
    opacity: 0;
    transition:
      border-color var(--motion-duration-fast) ease,
      transform var(--motion-duration-fast) var(--motion-ease-out),
      background-color var(--motion-duration-fast) ease;

    &:hover {
      border-color: color-mix(in srgb, $primary 45%, transparent);
      transform: translateY(-2px);

      .knowledge-icon {
        :deep(.icon-cube) {
          transform: translateY(-2px) rotate(-5deg);
        }

        :deep(.icon-responsive .responsive-phone) {
          transform: translate(1.2px, -1.5px);
        }

        :deep(.icon-motion .motion-c1) {
          transform: translate(-1.5px, 1.5px);
        }

        :deep(.icon-motion .motion-c3) {
          transform: translate(1.5px, -1.5px);
        }

        :deep(.icon-code .code-left) {
          transform: translateX(-1.6px);
        }

        :deep(.icon-code .code-right) {
          transform: translateX(1.6px);
        }
      }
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
        overflow: visible;
        transition: transform var(--motion-duration-base) var(--motion-ease-out);
      }

      :deep(.responsive-phone),
      :deep(.motion-c1),
      :deep(.motion-c3),
      :deep(.code-left),
      :deep(.code-right) {
        transition: transform var(--motion-duration-base) var(--motion-ease-out);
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

  &.is-revealed {
    .about-me-content {
      opacity: 1;
      transform: translate3d(0, 0, 0);
    }

    // Usa `backwards` para liberar `transform` al concluir y no bloquear el `:hover`
    .knowledge-card {
      opacity: 1;
      animation: aboutCardReveal var(--motion-duration-reveal) var(--motion-ease-out)
        var(--reveal-delay, 0ms) backwards;
    }
  }

  @keyframes aboutCardReveal {
    from {
      opacity: 0;
      transform: translate3d(0, var(--motion-distance-md), 0);
    }

    to {
      opacity: 1;
      transform: translate3d(0, 0, 0);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .about-me-content,
    .knowledge-card {
      opacity: 1;
      transform: none;
      transition: none;
      animation: none;
    }

    .knowledge-card:hover {
      transform: none;

      .knowledge-icon :deep(*) {
        transform: none;
      }
    }
  }
}
</style>
