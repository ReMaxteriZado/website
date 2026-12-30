<script setup>
import { useStore } from 'vuex'
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'

const TITLE_ANIMATION_DURATION = 500

const store = useStore()
const { t } = useI18n()
const titleRef = ref(null)
const titleTextRef = ref(null)
const totalMonths = ref(0)
const monthRefs = ref([])

const timelineStart = new Date('2020-01-01')

function monthIndex(dateStr) {
  const d = new Date(dateStr)
  return (
    (d.getFullYear() - timelineStart.getFullYear()) * 12 + (d.getMonth() - timelineStart.getMonth())
  )
}

const experienceByMonthIndex = computed(() => {
  const map = {}
  experiences.value.forEach((exp) => {
    map[monthIndex(exp.startDate)] = exp
  })
  return map
})

const yearByMonthIndex = computed(() => {
  const map = {}
  const startYear = timelineStart.getFullYear()
  const endYear = new Date().getFullYear()
  for (let year = startYear; year <= endYear; year++) {
    const idx = monthIndex(`${year}-01-01`)
    if (idx >= 0 && idx < totalMonths.value) {
      map[idx] = year
    }
  }
  return map
})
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

function calculateTotalMonths() {
  const endDate = new Date()
  const years = endDate.getFullYear() - timelineStart.getFullYear()
  const months = endDate.getMonth() - timelineStart.getMonth()
  totalMonths.value = years * 12 + months + 1
}

function getHeightFromDistance(distance) {
  if (distance <= 5) return 10
  if (distance <= 15) return 10 - ((distance - 5) / 10) * 5
  if (distance <= 30) return 5 - ((distance - 15) / 15) * 4
  return 1
}

let rafId = null
let touchMediaQuery = null

function isTouchDevice() {
  return touchMediaQuery?.matches ?? false
}

function resetBarHeights() {
  if (rafId) {
    cancelAnimationFrame(rafId)
    rafId = null
  }

  monthRefs.value.forEach((el) => {
    const lineEl = el?.querySelector('.timeline-months-line')
    if (lineEl) {
      lineEl.style.height = ''
    }
  })
}

function onPointerMove(e) {
  if (isTouchDevice() || e.pointerType !== 'mouse') return
  if (rafId) return
  rafId = requestAnimationFrame(() => {
    const cursorX = e.clientX
    const cursorY = e.clientY

    monthRefs.value.forEach((el) => {
      if (!el) return
      const lineEl = el.querySelector('.timeline-months-line')
      if (!lineEl) return
      const rect = el.getBoundingClientRect()
      const closestX = Math.max(rect.left, Math.min(cursorX, rect.right))
      const closestY = Math.max(rect.top, Math.min(cursorY, rect.bottom))
      const dx = cursorX - closestX
      const dy = (cursorY - closestY) / 4
      const distance = Math.sqrt(dx ** 2 + dy ** 2)
      const minHeight = el.dataset.company ? 3 : 1
      lineEl.style.height = `${Math.max(minHeight, getHeightFromDistance(distance))}rem`
    })

    rafId = null
  })
}

function onTouchMediaChange(e) {
  if (e.matches) {
    resetBarHeights()
  }
}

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

function getImageUrl(imageName) {
  return new URL(`../../../assets/images/companies/${imageName}`, import.meta.url).href
}

onMounted(() => {
  calculateTotalMonths()
  touchMediaQuery = window.matchMedia?.('(hover: none), (pointer: coarse)') ?? null
  touchMediaQuery?.addEventListener('change', onTouchMediaChange)
  window.addEventListener('pointermove', onPointerMove)

  let animationIn = false
  let animationOut = false
  let mouseIn = false

  titleRef.value.addEventListener('mouseenter', () => {
    mouseIn = true
    startAnimationIn()
  })

  titleRef.value.addEventListener('mouseleave', () => {
    mouseIn = false
    startAnimationOut()
  })

  function startAnimationIn() {
    if (!animationOut) {
      animationIn = true
      titleRef.value.classList.add('start-animation')
      titleTextRef.value.classList.add('white')

      setTimeout(() => {
        animationIn = false

        if (!mouseIn) {
          startAnimationOut()
        }
      }, TITLE_ANIMATION_DURATION)
    }
  }

  function startAnimationOut() {
    if (!animationIn) {
      animationOut = true
      titleRef.value.classList.add('end-animation')
      titleTextRef.value.classList.remove('white')

      setTimeout(() => {
        titleRef.value.classList.remove('start-animation', 'end-animation')
        animationOut = false

        if (mouseIn) {
          startAnimationIn()
        }
      }, TITLE_ANIMATION_DURATION)
    }
  }
})

onUnmounted(() => {
  touchMediaQuery?.removeEventListener('change', onTouchMediaChange)
  window.removeEventListener('pointermove', onPointerMove)
  if (rafId) cancelAnimationFrame(rafId)
})
</script>

<template>
  <section id="experience" class="experience section-alt-bg flex flex-column align-items-center">
    <div
      ref="titleRef"
      class="title-wrapper flex justify-content-center align-items-center px-3 py-2"
      :style="{ '--title-animation-duration': TITLE_ANIMATION_DURATION + 'ms' }"
    >
      <h2 ref="titleTextRef" class="title">{{ t('home.experienceTitle') }}</h2>
      <div class="moving-title-background" aria-hidden="true"></div>
    </div>

    <ol class="sr-only" :aria-label="t('experience.listLabel')">
      <li v-for="exp in experiences" :key="exp.company">
        <h3>{{ exp.role }} — {{ exp.company }}</h3>
        <p>{{ exp.startDate }} — {{ exp.endDate }}</p>
        <p>{{ exp.description }}</p>
      </li>
    </ol>

    <div class="timeline">
      <div class="timeline-line"></div>
      <div class="container">
        <div class="timeline-wrapper">
          <div
            v-for="n in totalMonths"
            :key="`line-${n}`"
            class="timeline-months"
            :data-company="
              experienceByMonthIndex[n - 1] ? experienceByMonthIndex[n - 1].company : undefined
            "
            :data-year="yearByMonthIndex[n - 1] || undefined"
            :ref="
              (el) => {
                if (el) monthRefs[n - 1] = el
              }
            "
            :style="{
              width: `calc(100% / ${totalMonths})`,
              left: `calc((100% / ${totalMonths}) * ${n - 1})`,
            }"
          >
            <div class="timeline-months-line"></div>
          </div>
          <div
            v-for="n in totalMonths"
            :key="`label-${n}`"
            class="timeline-labels-wrapper"
            :style="{
              width: `calc(100% / ${totalMonths})`,
              left: `calc((100% / ${totalMonths}) * ${n - 1})`,
            }"
          >
            <span v-if="yearByMonthIndex[n - 1]" class="timeline-tag timeline-labels-year">
              {{ yearByMonthIndex[n - 1] }}
            </span>
            <button
              v-if="experienceByMonthIndex[n - 1]"
              type="button"
              class="timeline-tag timeline-labels-company hover-element hover-element-without-bg"
              @click="focusExperience(experienceByMonthIndex[n - 1])"
            >
              {{ experienceByMonthIndex[n - 1].company }}
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style lang="scss" scoped>
.experience {
  padding: 15rem 0 25rem 0;
  overflow-x: clip;

  @media (max-width: calc($xl - 1px)), (pointer: coarse) {
    padding: 7rem 0 12rem 0;
  }

  @media (max-width: calc($lg - 1px)) {
    padding: 4.5rem 0 16rem 0;
  }

  .title-wrapper {
    position: relative;
    overflow: hidden;

    .title {
      margin: 0;
      font-family: $font-display;
      font-size: 4rem;
      font-weight: 700;
      letter-spacing: -0.02em;
      z-index: 1;
      transition: color var(--title-animation-duration) ease-out;

      @media (max-width: calc($sm - 1px)) {
        font-size: 2.5rem;
      }

      &.white {
        color: white;
      }
    }

    .moving-title-background {
      position: absolute;
      left: 0;
      top: 0;
      width: 0px;
      height: 100%;
      background-color: $secondary;
      border-radius: 0.25rem;
    }

    &.start-animation {
      .moving-title-background {
        animation: expandWidth var(--title-animation-duration) ease-out forwards;

        @keyframes expandWidth {
          from {
            width: 0;
          }
          to {
            width: 100%;
          }
        }
      }
    }

    &.end-animation {
      .moving-title-background {
        animation: shrinkWidth var(--title-animation-duration) ease-out forwards;
        left: unset;
        right: 0;

        @keyframes shrinkWidth {
          from {
            width: 100%;
          }
          to {
            width: 0;
          }
        }
      }
    }
  }

  $main-opacity: 0.5;

  .timeline {
    margin-top: 10rem;
    position: relative;
    width: 100%;

    @media (max-width: calc($xl - 1px)), (pointer: coarse) {
      margin-top: 6rem;
    }

    @media (max-width: calc($lg - 1px)) {
      margin-top: 4.5rem;
    }

    .timeline-line {
      position: absolute;
      top: 50%;
      left: 0;
      transform: translateY(-50%);
      height: 2px;
      width: 100%;
      background-color: $primary;
      opacity: $main-opacity;
    }

    .timeline-wrapper {
      position: relative;
      margin: auto;
      height: 2rem;
      width: 100%;

      .timeline-months {
        height: 1rem;
        position: absolute;
        top: 50%;
        transform: translateY(-50%);

        @media (max-width: calc($lg - 1px)) {
          display: none;

          &[data-year],
          &:nth-child(6n + 1) {
            display: block;
          }
        }

        .timeline-months-line {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          height: 1rem;
          width: 2px;
          background-color: $primary;
          opacity: $main-opacity;
          transition: height 0.15s ease;
        }

        @media (hover: none), (pointer: coarse) {
          &[data-year] .timeline-months-line {
            height: 2rem;
            opacity: 0.85;
          }
        }
      }

      .timeline-labels-wrapper {
        position: absolute;
        top: 50%;
        transform: translateY(-50%);

        .timeline-tag {
          position: absolute;
          left: 50%;
          white-space: nowrap;
          font-family: $font-mono;
          font-size: 0.74rem;
          font-weight: 600;
          letter-spacing: 0.05em;
          font-variant-numeric: tabular-nums;
          transform: translateX(-50%);
          padding: 0.25rem 0.5rem;
          border-radius: 0.25rem;

          &.timeline-labels-year {
            background-color: $section-alt-bg;
            color: $secondary;
            bottom: calc(100% + 0.75rem);
            transition: background-color 0.3s ease;

            @media (hover: none), (pointer: coarse) {
              bottom: calc(100% + 1.25rem);
            }

            @media (max-width: calc($sm - 1px)) {
              font-size: 0.7rem;
              padding: 0.2rem 0.3rem;
            }
          }

          &.timeline-labels-company {
            border: 0;
            cursor: none;
            color: white;
            background-color: $secondary;
            top: 2.5rem;

            @media (max-width: calc($lg - 1px)) {
              writing-mode: vertical-rl;
              text-orientation: mixed;
              padding: 0.5rem 0.25rem;
              top: 2rem;
            }
          }
        }
      }
    }
  }
}
</style>
