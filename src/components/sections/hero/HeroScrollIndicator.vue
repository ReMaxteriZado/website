<script setup>
/**
 * HeroScrollIndicator
 *
 * Responsabilidad: Indicador circular animado en la base del Hero que gira de forma continua
 * y acelera al hacer scroll, clic o mantener pulsado.
 * Comportamiento especial: Usa `requestAnimationFrame` normalizado a 60 FPS y se pausa
 * automáticamente cuando el elemento sale del viewport (`useElementVisibility`).
 */
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { useElementVisibility } from '@/composables/useElementVisibility'

const { t } = useI18n()
const rootRef = ref(null)
const textRef = ref(null)
const { isVisible } = useElementVisibility(rootRef)
const prefersReducedMotion = ref(false)

const rotatingChars = computed(() => {
  // Espacios de no separación (`\u00A0`) para conservar un espaciado uniforme al distribuir caracteres en 360°
  const segment = `\u00A0\u00A0${t('home.scrollDown')}\u00A0\u00A0`
  return segment.repeat(4).split('')
})

const charAngle = computed(() => 360 / rotatingChars.value.length)

let rafId = null
let holdInterval = null
let clickBoostTimeout = null
let reducedMotionQuery = null
let lastFrameTime = 0
let lastScrollTop = 0
let currentRotation = 0
let rotationMultiplier = 1

function tick(now) {
  if (!isVisible.value || prefersReducedMotion.value) {
    rafId = null
    return
  }

  // Limita `deltaFrames` a 3 para evitar saltos bruscos de ángulo al volver de una pestaña inactiva
  const deltaFrames = lastFrameTime ? Math.min((now - lastFrameTime) / (1000 / 60), 3) : 1
  lastFrameTime = now

  currentRotation = (currentRotation + 0.3 * rotationMultiplier * deltaFrames) % 360
  if (textRef.value) {
    textRef.value.style.transform = `rotate(${currentRotation}deg)`
  }

  rafId = window.requestAnimationFrame(tick)
}

function startLoop() {
  if (rafId !== null || !isVisible.value || prefersReducedMotion.value) return
  lastFrameTime = 0
  rafId = window.requestAnimationFrame(tick)
}

function stopLoop() {
  if (rafId !== null) {
    window.cancelAnimationFrame(rafId)
    rafId = null
  }
}

function handleClick() {
  rotationMultiplier += 50
  if (clickBoostTimeout) clearTimeout(clickBoostTimeout)
  clickBoostTimeout = setTimeout(() => {
    rotationMultiplier = 1
    clickBoostTimeout = null
  }, 100)
}

function handleHoldStart() {
  if (holdInterval) clearInterval(holdInterval)
  holdInterval = setInterval(() => {
    if (rotationMultiplier > 50) return
    rotationMultiplier += 3
  }, 50)
}

function handleHoldEnd() {
  if (holdInterval) {
    clearInterval(holdInterval)
    holdInterval = null
  }
  rotationMultiplier = 1
}

function handleWindowScroll() {
  if (!isVisible.value || prefersReducedMotion.value) return
  const currentScroll = window.scrollY
  if (currentScroll > lastScrollTop) {
    currentRotation = (currentRotation + 1 * rotationMultiplier) % 360
  }
  lastScrollTop = currentScroll <= 0 ? 0 : currentScroll
}

function handleReducedMotionChange(event) {
  prefersReducedMotion.value = event.matches
  if (prefersReducedMotion.value) {
    stopLoop()
  } else if (isVisible.value) {
    startLoop()
  }
}

watch(isVisible, (visible) => {
  if (visible && !prefersReducedMotion.value) {
    startLoop()
  } else {
    stopLoop()
  }
})

onMounted(() => {
  reducedMotionQuery = window.matchMedia?.('(prefers-reduced-motion: reduce)') ?? null
  prefersReducedMotion.value = reducedMotionQuery?.matches ?? false
  reducedMotionQuery?.addEventListener('change', handleReducedMotionChange)
  window.addEventListener('scroll', handleWindowScroll, { passive: true })
  startLoop()
})

onBeforeUnmount(() => {
  stopLoop()
  handleHoldEnd()
  if (clickBoostTimeout) {
    clearTimeout(clickBoostTimeout)
    clickBoostTimeout = null
  }
  reducedMotionQuery?.removeEventListener('change', handleReducedMotionChange)
  window.removeEventListener('scroll', handleWindowScroll)
})
</script>

<template>
  <div ref="rootRef" class="scroll-down hover-element" aria-hidden="true">
    <div class="ring"></div>
    <div class="rotating-text">
      <div
        ref="textRef"
        class="text"
        @click="handleClick"
        @pointerdown="handleHoldStart"
        @pointerup="handleHoldEnd"
        @pointercancel="handleHoldEnd"
        @pointerleave="handleHoldEnd"
      >
        <span
          v-for="(char, i) in rotatingChars"
          :key="i"
          :style="{ transform: `rotate(${i * charAngle}deg)` }"
          >{{ char }}</span
        >
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
$max-size: 300px;
$rotating-size: 15px;

.scroll-down {
  position: absolute;
  top: 100vh;
  right: 4rem;
  transform: translateY(-50%);
  border-radius: 100%;
  width: $max-size;
  height: $max-size;

  .ring {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 100%;
    height: 100%;
    border-radius: 100%;
    border: 40px solid $primary;
    animation: indicatorEnter 580ms var(--motion-ease-out) 260ms both;
  }

  .rotating-text {
    width: calc($max-size - $rotating-size);
    height: calc($max-size - $rotating-size);
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    animation: indicatorEnter 580ms var(--motion-ease-out) 300ms both;

    .text {
      position: absolute;
      width: 100%;
      height: 100%;
      font-family: $font-mono;
      color: white;
      font-size: 16px;
      will-change: transform;

      span {
        position: absolute;
        left: 50%;
        font-size: 1.2em;
        transform-origin: 0 calc(($max-size - $rotating-size) / 2);
      }
    }
  }

  @keyframes indicatorEnter {
    from {
      opacity: 0;
      transform: translate(-50%, -50%) scale(0.9);
    }

    to {
      opacity: 1;
      transform: translate(-50%, -50%) scale(1);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .ring,
    .rotating-text {
      animation: none;
    }
  }

  @media (max-width: calc($lg - 1px)) {
    top: 50vh;
    right: 50%;
    transform: translate(50%, -50%);
    z-index: $scroll-down-z-index;
  }
}
</style>
