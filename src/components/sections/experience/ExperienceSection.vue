<script setup>
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import ExperienceTimeline from '@/components/sections/experience/ExperienceTimeline.vue'
import { EXPERIENCE_START_YEAR, EXPERIENCES } from '@/data/experiences'
import { useDetailModal } from '@/composables/useDetailModal'
import { useScrollReveal } from '@/composables/useScrollReveal'
import { formatYearRange, getDatePercent, getTimelineBounds } from '@/utils/dateRange'

const { t } = useI18n()
const { openSection } = useDetailModal()

const sectionRef = ref(null)
const { isRevealed } = useScrollReveal(sectionRef, { threshold: 0.12 })
const hoveredIndex = ref(null)
const bounds = getTimelineBounds(EXPERIENCE_START_YEAR)

const experiences = computed(() =>
  EXPERIENCES.map((exp) => ({
    ...exp,
    role: t(`experience.${exp.id}.role`),
    yearRange: formatYearRange(exp, t('experience.today')),
    percent: getDatePercent(exp.startDate, bounds),
  })),
)

function handleSelectExperience(index) {
  openSection('experience', index)
}
</script>

<template>
  <section
    id="experience"
    ref="sectionRef"
    class="experience section-alt-bg"
    :class="{ 'is-revealed': isRevealed }"
  >
    <div class="experience-container container">
      <header class="experience-header">
        <h2 class="title">{{ t('home.experienceTitle') }}</h2>
        <p class="subtitle">
          {{ bounds.startYear }} &ndash; {{ bounds.endYear }} &bull; {{ t('experience.subtitle') }}
        </p>
      </header>

      <ExperienceTimeline
        :items="experiences"
        :start-year="bounds.startYear"
        :end-year="bounds.endYear"
        :total-steps="bounds.totalSteps"
        :active-index="hoveredIndex"
        :revealed="isRevealed"
        @hover-change="hoveredIndex = $event"
        @select="handleSelectExperience"
      />

      <div class="experience-grid" role="list" :aria-label="t('experience.listLabel')">
        <article
          v-for="(exp, idx) in experiences"
          :key="exp.id"
          role="listitem"
          class="experience-card hover-element hover-element-fit hover-element-without-bg"
          :class="{
            'is-current': exp.isPresent,
            'is-active': hoveredIndex === idx,
          }"
          :style="{ '--reveal-delay': `${260 + idx * 80}ms` }"
          @mouseenter="hoveredIndex = idx"
          @mouseleave="hoveredIndex = null"
        >
          <div class="card-top">
            <span class="card-dates">{{ exp.yearRange }}</span>
            <span v-if="exp.isPresent" class="current-badge">
              {{ t('experience.currentBadge') }}
            </span>
          </div>

          <h3 class="card-company">
            <button
              type="button"
              class="card-trigger"
              @focus="hoveredIndex = idx"
              @blur="hoveredIndex = null"
              @click="handleSelectExperience(idx)"
            >
              {{ exp.company }}
            </button>
          </h3>

          <div class="card-footer">
            <span class="card-role">{{ exp.role }}</span>
            <span class="card-see-more" aria-hidden="true">
              <span>{{ t('experience.seeMore') }}</span>
              <i class="pi pi-arrow-right"></i>
            </span>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<style lang="scss" scoped>
.experience {
  padding: 9rem 0 11rem 0;
  overflow-x: clip;

  @media (max-width: calc($xl - 1px)), (pointer: coarse) {
    padding: 6.5rem 0 8rem 0;
  }

  @media (max-width: calc($lg - 1px)) {
    padding: 4.5rem 0 6rem 0;
  }

  .experience-container {
    max-width: $container-max-width;
  }

  .experience-header {
    text-align: center;
    margin-bottom: 4.25rem;
    opacity: 0;
    transform: translate3d(0, var(--motion-distance-sm), 0);
    transition:
      opacity var(--motion-duration-reveal) var(--motion-ease-out),
      transform var(--motion-duration-reveal) var(--motion-ease-out);

    @media (max-width: calc($lg - 1px)) {
      margin-bottom: 3rem;
    }

    .title {
      margin: 0;
      font-family: $font-display;
      font-size: clamp(2.25rem, 4.5vw, 3.75rem);
      font-weight: 700;
      letter-spacing: -0.02em;
      line-height: 1.1;
      color: var(--p-text-color);
    }

    .subtitle {
      margin: 0.9rem 0 0 0;
      font-family: $font-mono;
      font-size: 0.95rem;
      font-weight: 400;
      letter-spacing: 0.04em;
      font-variant-numeric: tabular-nums;
      color: var(--p-text-muted-color, #9ca3af);

      @media (max-width: calc($sm - 1px)) {
        font-size: 0.82rem;
      }
    }
  }

  .experience-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 1.5rem;

    @media (max-width: calc($lg - 1px)) {
      grid-template-columns: 1fr;
    }
  }

  .experience-card {
    position: relative;
    overflow: hidden;
    background-color: var(--surface-card-elevated);
    border: 1px solid var(--surface-card-border);
    border-radius: 1rem;
    padding: 1.5rem 1.75rem;
    display: flex;
    flex-direction: column;
    min-height: 10.75rem;
    opacity: 0;
    transition:
      border-color var(--motion-duration-fast) ease,
      transform var(--motion-duration-fast) var(--motion-ease-out),
      background-color var(--motion-duration-fast) ease;

    &::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 2px;
      background-color: $primary;
      transform: scaleX(0);
      transform-origin: left center;
      transition: transform var(--motion-duration-base) var(--motion-ease-out);
      pointer-events: none;
    }

    @media (max-width: calc($sm - 1px)) {
      padding: 1.35rem 1.35rem;
    }

    &.is-current {
      border-color: var(--exp-card-border-current);

      &::before {
        background-color: var(--exp-accent-current);
      }

      .card-top .card-dates,
      .card-footer .card-role {
        color: var(--exp-accent-current);
      }
    }

    &:hover,
    &:focus-within,
    &.is-active {
      border-color: color-mix(in srgb, $primary 55%, transparent);
      transform: translateY(-2px);

      &::before {
        transform: scaleX(1);
      }

      &.is-current {
        border-color: color-mix(in srgb, var(--exp-accent-current) 65%, transparent);
      }

      .card-see-more i {
        transform: translateX(4px);
      }
    }

    .card-top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 0.75rem;
      min-height: 1.85rem;

      .card-dates {
        font-family: $font-mono;
        font-size: 0.85rem;
        font-weight: 500;
        letter-spacing: 0.04em;
        font-variant-numeric: tabular-nums;
        color: $primary;
      }

      .current-badge {
        display: inline-flex;
        align-items: center;
        padding: 0.25rem 0.85rem;
        border-radius: 999px;
        font-family: $font-mono;
        font-size: 0.76rem;
        font-weight: 500;
        letter-spacing: 0.03em;
        color: var(--exp-accent-current);
        background-color: var(--exp-accent-current-bg);
        border: 1px solid var(--exp-accent-current-border);
      }
    }

    .card-company {
      margin: 0.75rem 0 1.5rem 0;
      font-family: $font-display;
      font-size: 1.4rem;
      font-weight: 600;
      letter-spacing: 0.01em;
      line-height: 1.25;
      color: var(--p-text-color);

      @media (max-width: calc($sm - 1px)) {
        font-size: 1.2rem;
      }
    }

    // Patrón "stretched-link": hace clicable toda la tarjeta preservando `<h3>` accesible
    .card-trigger {
      all: unset;
      font: inherit;
      color: inherit;
      display: inline;

      &::after {
        content: '';
        position: absolute;
        inset: 0;
        border-radius: inherit;
      }

      &:focus-visible {
        outline: none;
      }
    }

    .card-footer {
      margin-top: auto;
      padding-top: 1rem;
      border-top: 1px solid var(--surface-card-divider);
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 1rem;

      .card-role {
        font-family: $font-mono;
        font-size: 0.82rem;
        font-weight: 400;
        letter-spacing: 0.02em;
        color: var(--p-text-muted-color, #9ca3af);
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      .card-see-more {
        display: inline-flex;
        align-items: center;
        gap: 0.4rem;
        flex-shrink: 0;
        font-family: $font-body;
        font-size: 0.85rem;
        font-weight: 600;
        color: $primary;

        i {
          font-size: 0.72rem;
          transition: transform var(--motion-duration-fast) var(--motion-ease-out);
        }
      }
    }
  }

  &.is-revealed {
    .experience-header {
      opacity: 1;
      transform: translate3d(0, 0, 0);
    }

    .experience-card {
      opacity: 1;
      animation: expCardReveal var(--motion-duration-reveal) var(--motion-ease-out)
        var(--reveal-delay, 0ms) backwards;
    }
  }

  @keyframes expCardReveal {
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
    .experience-header,
    .experience-card {
      opacity: 1;
      transform: none;
      transition: none;
      animation: none;
    }

    .experience-card::before {
      transition: none;
    }
  }
}
</style>
