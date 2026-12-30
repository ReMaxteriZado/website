<script setup>
/**
 * ExperienceTimeline
 *
 * Responsabilidad: Renderizar la línea temporal interactiva de años, marcas mensuales
 * magnéticas y botones de hitos laborales.
 *
 * Props:
 * - `items`: Experiencias con `id`, `company`, `startDate`, `isPresent`, `percent`, `yearRange`.
 * - `startYear` / `endYear` / `totalSteps`: Escala temporal calculada en `utils/dateRange.js`.
 * - `activeIndex`: Índice resaltado sincronizado con las tarjetas de `ExperienceSection`.
 *
 * Emits:
 * - `hover-change(index | null)`: Notifica foco/hover sobre un hito para resaltar su tarjeta.
 * - `select(index)`: Solicita abrir el detalle modal de la experiencia seleccionada.
 */
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'

const props = defineProps({
  items: {
    type: Array,
    required: true,
  },
  startYear: {
    type: Number,
    required: true,
  },
  endYear: {
    type: Number,
    required: true,
  },
  totalSteps: {
    type: Number,
    required: true,
  },
  activeIndex: {
    type: Number,
    default: null,
  },
  revealed: {
    type: Boolean,
    default: true,
  },
})

const emit = defineEmits(['hover-change', 'select'])
const { t } = useI18n()

const trackRef = ref(null)
const tickRefs = ref([])

let rafId = null
let touchMediaQuery = null
let cachedTickCenters = []
let cachedLineY = 0
let geometryDirty = true

const milestoneYears = computed(() => {
  const set = new Set()
  props.items.forEach((exp) => {
    const [year] = exp.startDate.split('-').map(Number)
    if (!Number.isNaN(year)) set.add(year)
  })
  return set
})

const timelineYears = computed(() => {
  const list = []
  const span = Math.max(1, props.endYear - props.startYear)
  for (let year = props.startYear; year <= props.endYear; year++) {
    list.push({
      year,
      percent: ((year - props.startYear) / span) * 100,
      isFirst: year === props.startYear,
      isLast: year === props.endYear,
      isMilestone: milestoneYears.value.has(year),
    })
  }
  return list
})

const timelineTicks = computed(() => {
  const list = []
  for (let i = 1; i < props.totalSteps; i++) {
    list.push({
      index: i,
      percent: (i / props.totalSteps) * 100,
      isYear: i % 12 === 0,
      isQuarter: i % 3 === 0,
    })
  }
  return list
})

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

function markGeometryDirty() {
  geometryDirty = true
}

function measureTrackGeometry() {
  geometryDirty = false
  const trackEl = trackRef.value
  if (!trackEl) return

  const lineEl = trackEl.querySelector('.timeline-line')
  cachedLineY = lineEl
    ? lineEl.getBoundingClientRect().top
    : trackEl.getBoundingClientRect().top + 18

  cachedTickCenters = tickRefs.value.map((el) => {
    if (!el) return null
    const rect = el.getBoundingClientRect()
    return {
      el,
      centerX: rect.left + rect.width / 2,
      baseHeight: el.dataset.year ? 22 : 10,
    }
  })
}

function resetTickHeights() {
  if (rafId !== null) {
    window.cancelAnimationFrame(rafId)
    rafId = null
  }

  tickRefs.value.forEach((el) => {
    if (el) el.style.height = ''
  })
}

function handlePointerEnter() {
  markGeometryDirty()
}

function handlePointerMove(event) {
  if (isTouchDevice() || event.pointerType !== 'mouse') return
  if (rafId !== null) return

  const cursorX = event.clientX
  const cursorY = event.clientY

  rafId = window.requestAnimationFrame(() => {
    rafId = null
    if (geometryDirty) {
      measureTrackGeometry()
    }

    // Dividir `dy` por 3.5 amplía el radio de influencia vertical para suavizar la onda magnética
    const dy = (cursorY - cachedLineY) / 3.5

    for (let i = 0; i < cachedTickCenters.length; i++) {
      const tick = cachedTickCenters[i]
      if (!tick) continue
      const dx = cursorX - tick.centerX
      const distance = Math.sqrt(dx * dx + dy * dy)
      const targetHeight = Math.max(
        tick.baseHeight,
        getHeightFromDistance(distance, tick.baseHeight),
      )
      tick.el.style.height = targetHeight > tick.baseHeight ? `${targetHeight}px` : ''
    }
  })
}

function handleTouchMediaChange(event) {
  if (event.matches) {
    resetTickHeights()
  }
}

onMounted(() => {
  touchMediaQuery = window.matchMedia?.('(hover: none), (pointer: coarse)') ?? null
  touchMediaQuery?.addEventListener('change', handleTouchMediaChange)
  window.addEventListener('resize', markGeometryDirty, { passive: true })
  window.addEventListener('scroll', markGeometryDirty, { passive: true })
})

onBeforeUnmount(() => {
  touchMediaQuery?.removeEventListener('change', handleTouchMediaChange)
  window.removeEventListener('resize', markGeometryDirty)
  window.removeEventListener('scroll', markGeometryDirty)
  resetTickHeights()
})
</script>

<template>
  <div
    class="timeline"
    :class="{ 'is-revealed': revealed }"
    :aria-label="t('experience.listLabel')"
    @pointerenter="handlePointerEnter"
    @pointermove="handlePointerMove"
    @pointerleave="resetTickHeights"
  >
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
          v-for="(tick, index) in timelineTicks"
          :key="tick.index"
          :ref="
            (el) => {
              if (el) tickRefs[index] = el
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
        v-for="(exp, index) in items"
        :key="exp.id"
        type="button"
        class="timeline-milestone hover-element hover-element-fit"
        :class="{
          'is-current': exp.isPresent,
          'is-active': activeIndex === index,
        }"
        :style="{
          left: `${exp.percent}%`,
          '--milestone-delay': `${220 + index * 90}ms`,
        }"
        :aria-label="`${exp.company} (${exp.yearRange})`"
        @mouseenter="emit('hover-change', index)"
        @mouseleave="emit('hover-change', null)"
        @focus="emit('hover-change', index)"
        @blur="emit('hover-change', null)"
        @click="emit('select', index)"
      >
        <span class="milestone-stem" aria-hidden="true"></span>
        <span class="milestone-dot" aria-hidden="true"></span>
      </button>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.timeline {
  width: 100%;
  margin-bottom: 4.25rem;
  padding: 1.5rem 0;
  margin-top: -1.5rem;

  @media (max-width: calc($lg - 1px)) {
    margin-bottom: 3rem;
  }

  .timeline-years {
    position: relative;
    height: 1.5rem;
    margin-bottom: 1.65rem;
    opacity: 0;
    transition: opacity 480ms var(--motion-ease-out) 180ms;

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
      transform: translateX(-50%) scaleX(0);
      transform-origin: center;
      height: 1.5px;
      background-color: color-mix(in srgb, $primary 65%, transparent);
      transition: transform var(--motion-duration-emphasis) var(--motion-ease-out) 100ms;
    }

    .timeline-ticks {
      position: absolute;
      top: 1.15rem;
      left: 0;
      right: 0;
      height: 0;
      opacity: 0;
      transition: opacity 480ms var(--motion-ease-out) 240ms;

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
        transform-origin: top center;
        width: 2px;
        height: 54px;
        border-radius: 999px;
        background-color: $primary;
        opacity: 0;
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
        opacity: 0;
        pointer-events: none;
        transition: transform 0.25s ease;
      }

      &.is-current {
        .milestone-stem,
        .milestone-dot {
          background-color: var(--exp-accent-current);
        }

        // Pulso discreto en el nodo del empleo actual
        .milestone-dot::after {
          content: '';
          position: absolute;
          inset: 0;
          border-radius: 50%;
          border: 1.5px solid var(--exp-accent-current);
          opacity: 0;
          pointer-events: none;
          animation: currentBeacon 2.6s ease-out infinite;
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

  &.is-revealed {
    .timeline-years,
    .timeline-track .timeline-ticks {
      opacity: 1;
    }

    .timeline-track {
      .timeline-line {
        transform: translateX(-50%) scaleX(1);
      }

      .timeline-milestone {
        .milestone-stem {
          opacity: 0.9;
          animation: stemGrow 480ms var(--motion-ease-out) var(--milestone-delay, 0ms) backwards;
        }

        .milestone-dot {
          opacity: 1;
          animation: dotPop 420ms var(--motion-ease-out) var(--milestone-delay, 0ms) backwards;
        }
      }
    }
  }

  @keyframes stemGrow {
    from {
      opacity: 0;
      transform: translateX(-50%) scaleY(0);
    }

    to {
      opacity: 0.9;
      transform: translateX(-50%) scaleY(1);
    }
  }

  @keyframes dotPop {
    from {
      opacity: 0;
      transform: scale(0);
    }

    to {
      opacity: 1;
      transform: scale(1);
    }
  }

  @keyframes currentBeacon {
    0% {
      transform: scale(1);
      opacity: 0.6;
    }

    70%,
    100% {
      transform: scale(2.6);
      opacity: 0;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .timeline-years,
    .timeline-track .timeline-ticks {
      opacity: 1;
      transition: none;
    }

    .timeline-track {
      .timeline-line {
        transform: translateX(-50%) scaleX(1);
        transition: none;
      }

      .timeline-milestone {
        .milestone-stem {
          opacity: 0.9;
          animation: none;
        }

        .milestone-dot {
          opacity: 1;
          animation: none;
        }

        &.is-current .milestone-dot::after {
          animation: none;
          display: none;
        }
      }
    }
  }
}
</style>
