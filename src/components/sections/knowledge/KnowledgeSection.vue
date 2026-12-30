<script setup>
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import SectionTitle from '@/components/ui/SectionTitle.vue'
import { SKILLS } from '@/data/skills'
import { useDetailModal } from '@/composables/useDetailModal'
import { useScrollReveal } from '@/composables/useScrollReveal'
import { getSkillIconUrl } from '@/utils/assetUrl'

const { t } = useI18n()
const { openSection } = useDetailModal()

const sectionRef = ref(null)
const { isRevealed } = useScrollReveal(sectionRef, { threshold: 0.1 })

const skills = computed(() =>
  SKILLS.map((skill) => ({
    ...skill,
    description: t(`skills.${skill.key}`),
    alt: t(`skillsAlt.${skill.key}`),
    iconUrl: getSkillIconUrl(skill.image),
  })),
)
</script>

<template>
  <section
    id="my-knowledge"
    ref="sectionRef"
    class="my-knowledge"
    :class="{ 'is-revealed': isRevealed }"
  >
    <div class="knowledge-container container">
      <div class="knowledge-header">
        <div class="header-text">
          <SectionTitle :title="t('home.knowledgeTitle')" class="mb-3" />
          <p class="subtitle">{{ t('home.knowledgeSubtitle') }}</p>
        </div>
      </div>

      <div class="knowledge-grid">
        <article
          v-for="(skill, index) in skills"
          :key="skill.key"
          class="knowledge-card hover-element hover-element-fit hover-element-without-bg"
          :style="{ '--reveal-delay': `${80 + index * 55}ms` }"
        >
          <div class="card-top">
            <div class="icon-badge">
              <img
                :src="skill.iconUrl"
                :alt="skill.alt"
                width="45"
                height="45"
                loading="lazy"
                decoding="async"
                class="skill-icon"
              />
            </div>
            <span class="card-number" aria-hidden="true">{{ skill.number }}</span>
          </div>

          <h3 class="card-title">
            <button type="button" class="card-trigger" @click="openSection('knowledge', index)">
              {{ skill.label }}
            </button>
          </h3>
          <p class="card-description">{{ skill.description }}</p>

          <span class="card-read-more" aria-hidden="true">
            <span>{{ t('home.readMore') }}</span>
            <i class="pi pi-arrow-right"></i>
          </span>
        </article>
      </div>
    </div>
  </section>
</template>

<style lang="scss" scoped>
.my-knowledge {
  padding: 10rem 0;

  @media (max-width: calc($xl - 1px)), (pointer: coarse) {
    padding: 6rem 0;
  }

  @media (max-width: calc($lg - 1px)) {
    padding: 4.5rem 0;
  }

  .knowledge-header {
    margin-bottom: 3rem;

    @media (max-width: calc($lg - 1px)) {
      margin-bottom: 2rem;
    }

    .header-text {
      max-width: 44rem;

      .subtitle {
        margin: 0;
        font-size: 1.5rem;
        line-height: 1.65;
        color: var(--p-text-muted-color, #9ca3af);
        opacity: 0;
        transform: translate3d(0, var(--motion-distance-sm), 0);
        transition:
          opacity var(--motion-duration-reveal) var(--motion-ease-out) 110ms,
          transform var(--motion-duration-reveal) var(--motion-ease-out) 110ms;

        @media (max-width: calc($lg - 1px)) {
          font-size: 1rem;
        }
      }
    }
  }

  .knowledge-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 1.5rem;
    position: relative;

    @media (max-width: calc($lg - 1px)) {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    @media (max-width: calc($sm - 1px)) {
      grid-template-columns: 1fr;
    }
  }

  .knowledge-card {
    position: relative;
    overflow: hidden;
    background-color: var(--surface-card-elevated);
    border: 1px solid var(--surface-card-border-subtle);
    border-radius: 1rem;
    padding: 1.75rem;
    display: flex;
    flex-direction: column;
    opacity: 0;
    transition:
      border-color var(--motion-duration-fast) ease,
      background-color var(--motion-duration-fast) ease;

    // Línea superior de acento: evita desplazar el bounding box para mantener exacto el cursor magnético
    &::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 2px;
      background: linear-gradient(90deg, $primary, color-mix(in srgb, $primary 35%, transparent));
      transform: scaleX(0);
      transform-origin: left center;
      transition: transform var(--motion-duration-base) var(--motion-ease-out);
      pointer-events: none;
    }

    &:hover,
    &:focus-within {
      border-color: color-mix(in srgb, $primary 45%, transparent);

      &::before {
        transform: scaleX(1);
      }

      .icon-badge {
        border-color: color-mix(in srgb, $primary 40%, transparent);
        background-color: color-mix(in srgb, $primary 8%, var(--icon-badge-bg));

        .skill-icon {
          transform: scale(1.08);
        }
      }

      .card-number {
        color: $primary;
        opacity: 1;
      }

      .card-read-more i {
        transform: translateX(4px);
      }
    }

    .card-top {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      margin-bottom: 1.75rem;

      .icon-badge {
        width: 2.85rem;
        height: 2.85rem;
        border-radius: 0.65rem;
        background-color: var(--icon-badge-bg);
        border: 1px solid var(--icon-badge-border);
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 0.55rem;
        transition:
          border-color var(--motion-duration-fast) ease,
          background-color var(--motion-duration-fast) ease;

        .skill-icon {
          width: 100%;
          height: 100%;
          object-fit: contain;
          filter: var(--icon-invert-filter);
          transition: transform var(--motion-duration-base) var(--motion-ease-out);
        }
      }

      .card-number {
        font-family: $font-mono;
        font-size: 0.8rem;
        font-weight: 500;
        font-variant-numeric: tabular-nums;
        letter-spacing: 0.06em;
        color: var(--p-text-muted-color, #9ca3af);
        opacity: 0.75;
        transition:
          color var(--motion-duration-fast) ease,
          opacity var(--motion-duration-fast) ease;
      }
    }

    .card-title {
      margin: 0 0 0.75rem 0;
      font-family: $font-display;
      font-size: 1.25rem;
      font-weight: 600;
      letter-spacing: -0.01em;
      line-height: 1.3;
      color: var(--p-text-color);
    }

    // Patrón "stretched-link": extiende el área clicable del botón a toda la tarjeta
    // manteniendo la semántica accesible de encabezado `<h3>` para lectores de pantalla.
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

    .card-description {
      margin: 0;
      font-size: 0.925rem;
      line-height: 1.65;
      color: var(--p-text-muted-color, #6b7280);
      display: -webkit-box;
      -webkit-line-clamp: 3;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }

    .card-read-more {
      margin-top: auto;
      padding-top: 1.25rem;
      display: inline-flex;
      align-items: center;
      gap: 0.45rem;
      font-family: $font-mono;
      font-size: 0.76rem;
      font-weight: 600;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      color: $primary;

      i {
        font-size: 0.7rem;
        transition: transform var(--motion-duration-fast) var(--motion-ease-out);
      }
    }
  }

  &.is-revealed {
    .knowledge-header .header-text .subtitle {
      opacity: 1;
      transform: translate3d(0, 0, 0);
    }

    .knowledge-card {
      opacity: 1;
      animation: skillCardReveal var(--motion-duration-reveal) var(--motion-ease-out)
        var(--reveal-delay, 0ms) backwards;
    }
  }

  @keyframes skillCardReveal {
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
    .knowledge-header .header-text .subtitle,
    .knowledge-card {
      opacity: 1;
      transform: none;
      transition: none;
      animation: none;
    }

    .knowledge-card::before,
    .knowledge-card .icon-badge .skill-icon,
    .knowledge-card .card-read-more i {
      transition: none;
    }
  }
}
</style>
