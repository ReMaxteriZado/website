<script setup>
import { useStore } from 'vuex'
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'

const store = useStore()
const { t } = useI18n()

const hoveredIndex = ref(null)
const tickRefs = ref([])
const trackRef = ref(null)

const startYear = 2020
const endYear = Math.max(new Date().getFullYear(), startYear + 1)
const totalSteps = (endYear - startYear) * 12

const experiences = computed(() => [
  {
    company: 'TCA-TIK',
    role: t('experience.tcatik.role'),
    startDate: '2020-03-01',
    endDate: '2022-04-30',
    isPresent: false,
    image: 'tcatik.png',
    description: t('experience.tcatik.description'),
  },
  {
    company: 'OCCAM AGENCIA DIGITAL',
    role: t('experience.occam.role'),
    startDate: '2022-04-01',
    endDate: '2023-11-30',
    isPresent: false,
    image: 'occam.png',
    description: t('experience.occam.description'),
  },
  {
    company: 'GESEIN',
    role: t('experience.gesein.role'),
    startDate: '2023-12-01',
    endDate: t('experience.present'),
    isPresent: true,
    image: 'gesein.png',
    description: t('experience.gesein.description'),
  },
])

const milestoneYears = computed(() => {
  const set = new Set()
  experiences.value.forEach((exp) => {
    const [year] = exp.startDate.split('-').map(Number)
    if (!Number.isNaN(year)) set.add(year)
  })
  return set
})

const timelineYears = computed(() => {
  const list = []
  const span = endYear - startYear
  for (let year = startYear; year <= endYear; year++) {
    list.push({
      year,
      percent: ((year - startYear) / span) * 100,
      isFirst: year === startYear,
      isLast: year === endYear,
      isMilestone: milestoneYears.value.has(year),
    })
  }
  return list
})

const timelineTicks = computed(() => {
  const list = []
  for (let i = 1; i < totalSteps; i++) {
    list.push({
      index: i,
      percent: (i / totalSteps) * 100,
      isYear: i % 12 === 0,
      isQuarter: i % 3 === 0,
    })
  }
  return list
})

function getPercentForDate(dateStr) {
  const [year, month] = dateStr.split('-').map(Number)
  const monthsFromStart = (year - startYear) * 12 + ((month || 1) - 1)
  const clamped = Math.max(0, Math.min(totalSteps, monthsFromStart))
  return (clamped / totalSteps) * 100
}

function getYearRange(exp) {
  const [expStartYear] = exp.startDate.split('-')
  if (exp.isPresent) {
    return `${expStartYear} \u2013 ${t('experience.today')}`
  }
  const [expEndYear] = exp.endDate.split('-')
  return `${expStartYear} \u2013 ${expEndYear}`
}

function getImageUrl(imageName) {
  return new URL(`../../../assets/images/companies/${imageName}`, import.meta.url).href
}

let rafId = null
let touchMediaQuery = null

function isTouchDevice() {
  return touchMediaQuery?.matches ?? false
}

function getHeightFromDistance(distance, baseHeight) {
  const maxHeight = 80
  if (distance <= 12) return maxHeight
  if (distance <= 36) return maxHeight - ((distance - 12) / 24) * 38
  if (distance <= 80) return 42 - ((distance - 36) / 44) * (42 - baseHeight)
  return baseHeight
}

function resetTickHeights() {
  if (rafId) {
    cancelAnimationFrame(rafId)
    rafId = null
  }

  tickRefs.value.forEach((el) => {
    if (el) {
      el.style.height = ''
    }
  })
}

function onPointerMove(e) {
  if (isTouchDevice() || e.pointerType !== 'mouse') return
  if (rafId) return

  rafId = requestAnimationFrame(() => {
    const cursorX = e.clientX
    const cursorY = e.clientY
    const trackRect = trackRef.value?.getBoundingClientRect()

    if (!trackRect) {
      rafId = null
      return
    }

    const lineY = trackRect.top + 18.4
    const dy = (cursorY - lineY) / 3.5

    tickRefs.value.forEach((el) => {
      if (!el) return
      const rect = el.getBoundingClientRect()
      const centerX = rect.left + rect.width / 2
      const dx = cursorX - centerX
      const distance = Math.sqrt(dx ** 2 + dy ** 2)
      const baseHeight = el.dataset.year ? 22 : 10
      const targetHeight = Math.max(baseHeight, getHeightFromDistance(distance, baseHeight))
      el.style.height = targetHeight > baseHeight ? `${targetHeight}px` : ''
    })

    rafId = null
  })
}

function onTouchMediaChange(e) {
  if (e.matches) {
    resetTickHeights()
  }
}

onMounted(() => {
  touchMediaQuery = window.matchMedia?.('(hover: none), (pointer: coarse)') ?? null
  touchMediaQuery?.addEventListener('change', onTouchMediaChange)
  window.addEventListener('pointermove', onPointerMove)
  document.documentElement.addEventListener('pointerleave', resetTickHeights)
})

onUnmounted(() => {
  touchMediaQuery?.removeEventListener('change', onTouchMediaChange)
  window.removeEventListener('pointermove', onPointerMove)
  document.documentElement.removeEventListener('pointerleave', resetTickHeights)
  if (rafId) cancelAnimationFrame(rafId)
})

function focusExperience(exp) {
  const currentIndex = experiences.value.findIndex((item) => item.company === exp.company)

  store.commit('setReadMore', {
    section: 'experience',
    sectionTitle: t('home.experienceTitle'),
    currentIndex: currentIndex >= 0 ? currentIndex : 0,
    items: experiences.value.map((item) => ({
      label: item.company,
      subtitle: item.role,
      startDate: item.startDate,
      endDate: item.endDate,
      isPresent: item.isPresent,
      description: item.description,
      image: item.image,
      getImageUrl,
    })),
  })
}
</script>

<template>
  <section id="experience" class="experience section-alt-bg">
    <div class="experience-container container">
      <header class="experience-header">
        <h2 class="title">{{ t('home.experienceTitle') }}</h2>
        <p class="subtitle">
          {{ startYear }} &ndash; {{ endYear }} &bull; {{ t('experience.subtitle') }}
        </p>
      </header>

      <div class="timeline" :aria-label="t('experience.listLabel')">
        <div class="timeline-years" aria-hidden="true">
          <span
            v-for="item in timelineYears"
            :key="item.year"
            class="timeline-year"
            :class="{
              'is-first': item.isFirst,
              'is-last': item.isLast,
              'is-milestone': item.isMilestone,
            }"
            :style="{ left: `${item.percent}%` }"
          >
            {{ item.year }}
          </span>
        </div>

        <div ref="trackRef" class="timeline-track">
          <div class="timeline-line" aria-hidden="true"></div>

          <div class="timeline-ticks" aria-hidden="true">
            <span
              v-for="(tick, idx) in timelineTicks"
              :key="tick.index"
              :ref="
                (el) => {
                  if (el) tickRefs[idx] = el
                }
              "
              :data-year="tick.isYear ? 'true' : undefined"
              class="timeline-tick"
              :class="{
                'is-year': tick.isYear,
                'is-quarter': tick.isQuarter,
              }"
              :style="{ left: `${tick.percent}%` }"
            ></span>
          </div>

          <button
            v-for="(exp, idx) in experiences"
            :key="exp.company"
            type="button"
            class="timeline-milestone hover-element hover-element-fit"
            :class="{
              'is-current': exp.isPresent,
              'is-active': hoveredIndex === idx,
            }"
            :style="{ left: `${getPercentForDate(exp.startDate)}%` }"
            :aria-label="`${exp.company} (${getYearRange(exp)})`"
            @mouseenter="hoveredIndex = idx"
            @mouseleave="hoveredIndex = null"
            @focus="hoveredIndex = idx"
            @blur="hoveredIndex = null"
            @click="focusExperience(exp)"
          >
            <span class="milestone-stem" aria-hidden="true"></span>
            <span class="milestone-dot" aria-hidden="true"></span>
          </button>
        </div>
      </div>

      <div class="experience-grid" role="list" :aria-label="t('experience.listLabel')">
        <article
          v-for="(exp, idx) in experiences"
          :key="exp.company"
          role="listitem"
          class="experience-card hover-element hover-element-fit hover-element-without-bg"
          :class="{
            'is-current': exp.isPresent,
            'is-active': hoveredIndex === idx,
          }"
          tabindex="0"
          @mouseenter="hoveredIndex = idx"
          @mouseleave="hoveredIndex = null"
          @focus="hoveredIndex = idx"
          @blur="hoveredIndex = null"
          @click="focusExperience(exp)"
          @keydown.enter.prevent="focusExperience(exp)"
          @keydown.space.prevent="focusExperience(exp)"
        >
          <div class="card-top">
            <span class="card-dates">{{ getYearRange(exp) }}</span>
            <span v-if="exp.isPresent" class="current-badge">
              {{ t('experience.currentBadge') }}
            </span>
          </div>

          <h3 class="card-company">{{ exp.company }}</h3>

          <div class="card-footer">
            <span class="card-role">{{ exp.role }}</span>
            <span class="card-see-more">
              <span>{{ t('experience.seeMore') }}</span>
              <i class="pi pi-arrow-right" aria-hidden="true"></i>
            </span>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<style lang="scss" scoped>
.experience {
  --exp-accent-current: #059669;
  --exp-accent-current-bg: rgba(5, 150, 105, 0.08);
  --exp-accent-current-border: rgba(5, 150, 105, 0.35);
  --exp-card-bg: var(--p-surface-0, #ffffff);
  --exp-card-border: rgba(15, 23, 42, 0.12);
  --exp-card-border-current: rgba(15, 23, 42, 0.28);
  --exp-card-divider: rgba(15, 23, 42, 0.08);
  --exp-year-muted: rgba(15, 23, 42, 0.48);

  padding: 9rem 0 11rem 0;
  overflow-x: clip;

  @media (max-width: calc($xl - 1px)), (pointer: coarse) {
    padding: 6.5rem 0 8rem 0;
  }

  @media (max-width: calc($lg - 1px)) {
    padding: 4.5rem 0 6rem 0;
  }

  .experience-container {
    max-width: 1580px;
  }

  .experience-header {
    text-align: center;
    margin-bottom: 4.25rem;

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

  .timeline {
    width: 100%;
    margin-bottom: 4.25rem;

    @media (max-width: calc($lg - 1px)) {
      margin-bottom: 3rem;
    }

    .timeline-years {
      position: relative;
      height: 1.5rem;
      margin-bottom: 1.65rem;

      .timeline-year {
        position: absolute;
        top: 0;
        transform: translateX(-50%);
        font-family: $font-mono;
        font-size: 0.8rem;
        font-weight: 500;
        letter-spacing: 0.05em;
        font-variant-numeric: tabular-nums;
        color: var(--exp-year-muted);
        user-select: none;

        @media (max-width: calc($sm - 1px)) {
          font-size: 0.7rem;

          &:not(.is-first):not(.is-last):not(.is-milestone) {
            display: none;
          }
        }

        &.is-first {
          transform: translateX(0);
        }

        &.is-last {
          transform: translateX(-100%);
          color: var(--exp-accent-current);
          font-weight: 600;
        }

        &.is-milestone:not(.is-last) {
          color: var(--p-text-color);
          font-weight: 600;
        }
      }
    }

    .timeline-track {
      position: relative;
      width: 100%;
      height: 4.25rem;

      .timeline-line {
        position: absolute;
        top: 1.15rem;
        left: 50%;
        width: 100vw;
        transform: translateX(-50%);
        height: 1.5px;
        background-color: color-mix(in srgb, $primary 65%, transparent);
      }

      .timeline-ticks {
        position: absolute;
        top: 1.15rem;
        left: 0;
        right: 0;
        height: 0;

        .timeline-tick {
          position: absolute;
          top: 0;
          width: 1px;
          height: 10px;
          transform: translate(-50%, -50%);
          background-color: color-mix(in srgb, $primary 55%, transparent);
          transition: height 0.15s ease;

          &.is-year {
            height: 22px;
            background-color: color-mix(in srgb, $primary 45%, transparent);
          }

          @media (max-width: calc($md - 1px)) {
            &:not(.is-quarter) {
              display: none;
            }
          }
        }
      }

      .timeline-milestone {
        position: absolute;
        top: 1.15rem;
        transform: translate(-50%, -50%);
        width: 32px;
        height: 32px;
        border-radius: 50%;
        padding: 0;
        border: 0;
        background: transparent;
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 2;

        &:focus-visible {
          outline: none;
        }

        .milestone-stem {
          position: absolute;
          top: 2px;
          left: 50%;
          transform: translateX(-50%);
          width: 2px;
          height: 54px;
          border-radius: 999px;
          background-color: $primary;
          opacity: 0.9;
          pointer-events: none;
          transition:
            height 0.25s ease,
            opacity 0.25s ease;
        }

        .milestone-dot {
          position: relative;
          width: 10px;
          height: 10px;
          border-radius: 50%;
          background-color: $primary;
          pointer-events: none;
          transition: transform 0.25s ease;
        }

        &.is-current {
          .milestone-stem {
            background-color: var(--exp-accent-current);
          }

          .milestone-dot {
            background-color: var(--exp-accent-current);
          }
        }

        &.is-active,
        &:hover,
        &:focus-visible {
          .milestone-stem {
            height: 60px;
            opacity: 1;
          }

          .milestone-dot {
            transform: scale(1.25);
          }
        }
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
    background-color: var(--exp-card-bg);
    border: 1px solid var(--exp-card-border);
    border-radius: 1rem;
    padding: 1.5rem 1.75rem;
    display: flex;
    flex-direction: column;
    min-height: 10.75rem;
    transition:
      border-color 0.25s ease,
      transform 0.25s ease,
      background-color 0.25s ease;

    @media (max-width: calc($sm - 1px)) {
      padding: 1.35rem 1.35rem;
    }

    &.is-current {
      border-color: var(--exp-card-border-current);

      .card-top .card-dates,
      .card-footer .card-role {
        color: var(--exp-accent-current);
      }
    }

    &:hover,
    &:focus-visible,
    &.is-active {
      outline: none;
      border-color: color-mix(in srgb, $primary 55%, transparent);
      transform: translateY(-2px);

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

    .card-footer {
      margin-top: auto;
      padding-top: 1rem;
      border-top: 1px solid var(--exp-card-divider);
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
          transition: transform 0.25s ease;
        }
      }
    }
  }
}
</style>

<style lang="scss">
.app-dark {
  #experience {
    --exp-accent-current: #34d399;
    --exp-accent-current-bg: rgba(52, 211, 153, 0.07);
    --exp-accent-current-border: rgba(52, 211, 153, 0.35);
    --exp-card-bg: rgba(255, 255, 255, 0.025);
    --exp-card-border: rgba(255, 255, 255, 0.12);
    --exp-card-border-current: rgba(255, 255, 255, 0.28);
    --exp-card-divider: rgba(255, 255, 255, 0.08);
    --exp-year-muted: rgba(255, 255, 255, 0.42);
  }
}
</style>
