<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useStore } from 'vuex'
import SectionTitle from '@/components/web/partials/SectionTitle.vue'

const { t } = useI18n()
const store = useStore()

const skillDefinitions = [
  {
    number: '01',
    label: 'Vue 3',
    key: 'vue',
    image: 'vue.png',
  },
  {
    number: '02',
    label: 'JavaScript',
    key: 'javascript',
    image: 'js.png',
  },
  {
    number: '03',
    label: 'CSS3',
    key: 'css',
    image: 'css3.png',
  },
  {
    number: '04',
    label: 'HTML5',
    key: 'html',
    image: 'html5.png',
  },
  {
    number: '05',
    label: 'SASS',
    key: 'sass',
    image: 'sass.png',
  },
  {
    number: '06',
    label: 'Git',
    key: 'git',
    image: 'git.png',
  },
]

const skills = computed(() =>
  skillDefinitions.map((skill) => ({
    ...skill,
    description: t(`skills.${skill.key}`),
  })),
)

function getImageUrl(imageName, fromCropped = false) {
  return new URL(
    `../../../assets/images/skills/${fromCropped ? `cropped/${imageName}` : imageName}`,
    import.meta.url,
  ).href
}

function openReadMore(skill) {
  const currentIndex = skills.value.findIndex((item) => item.key === skill.key)

  store.commit('setReadMore', {
    section: 'knowledge',
    sectionTitle: t('home.knowledgeTitle'),
    currentIndex: currentIndex >= 0 ? currentIndex : 0,
    items: skills.value.map((item) => ({
      label: item.label,
      description: item.description,
      image: item.image,
      getImageUrl,
    })),
  })
}
</script>

<template>
  <section id="my-knowledge" class="my-knowledge">
    <div class="knowledge-container container">
      <div class="knowledge-header">
        <div class="header-text">
          <SectionTitle :title="t('home.knowledgeTitle')" class="mb-3" />
          <p class="subtitle">{{ t('home.knowledgeSubtitle') }}</p>
        </div>
      </div>

      <div class="knowledge-grid">
        <article
          v-for="skill in skills"
          :key="skill.key"
          class="knowledge-card hover-element hover-element-fit hover-element-without-bg"
          tabindex="0"
          role="button"
          @click="openReadMore(skill)"
          @keydown.enter.prevent="openReadMore(skill)"
          @keydown.space.prevent="openReadMore(skill)"
        >
          <div class="card-top">
            <div class="icon-badge">
              <img
                :src="getImageUrl(skill.image)"
                :alt="t(`skillsAlt.${skill.key}`)"
                width="45"
                height="45"
                loading="lazy"
                decoding="async"
                class="skill-icon"
              />
            </div>
            <span class="card-number" aria-hidden="true">{{ skill.number }}</span>
          </div>

          <h3 class="card-title">{{ skill.label }}</h3>
          <p class="card-description">{{ skill.description }}</p>

          <span class="card-read-more">
            <span>{{ t('home.readMore') }}</span>
            <i class="pi pi-arrow-right" aria-hidden="true"></i>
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
    background-color: var(--p-surface-50, #f8fafc);
    border: 1px solid var(--p-content-border-color, rgba(0, 0, 0, 0.08));
    border-radius: 1rem;
    padding: 1.75rem;
    display: flex;
    flex-direction: column;
    transition:
      border-color 0.25s ease,
      transform 0.25s ease,
      background-color 0.25s ease;

    &:hover,
    &:focus-visible {
      outline: none;
      border-color: color-mix(in srgb, $primary 45%, transparent);

      .icon-badge {
        border-color: color-mix(in srgb, $primary 40%, transparent);
      }

      .card-read-more {
        color: $primary;

        i {
          transform: translateX(3px);
        }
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
        background-color: rgba(0, 0, 0, 0.05);
        border: 1px solid rgba(0, 0, 0, 0.08);
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 0.55rem;
        transition: border-color 0.25s ease;

        .skill-icon {
          width: 100%;
          height: 100%;
          object-fit: contain;
          filter: invert(1);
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
      color: var(--p-text-muted-color, #6b7280);
      transition: color 0.25s ease;

      i {
        font-size: 0.7rem;
        transition: transform 0.25s ease;
      }
    }
  }
}
</style>

<style lang="scss">
.app-dark {
  #my-knowledge {
    .knowledge-card {
      background-color: rgba(255, 255, 255, 0.025);
      border-color: rgba(255, 255, 255, 0.08);

      .icon-badge {
        background-color: rgba(255, 255, 255, 0.05);
        border-color: rgba(255, 255, 255, 0.09);

        .skill-icon {
          filter: none;
        }
      }
    }
  }
}
</style>
