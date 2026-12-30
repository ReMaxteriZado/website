<script setup>
/**
 * ParticlesCanvas
 *
 * Responsabilidad: Wrapper seguro en Vue 3 para la librería global `particles.js`
 * (cargada con `defer` en `index.html` vía `public/scripts/particles.min.js`).
 *
 * Props:
 * - `id` (String, required): ID único del contenedor requerido por `window.particlesJS(id, config)`.
 * - `particleCount` (Number, default: 40): Densidad base de partículas.
 *
 * Comportamiento especial:
 * - Pausa el bucle `requestAnimationFrame` interno cuando sale del viewport o la pestaña se oculta.
 * - Destruye la instancia y limpia `window.pJSDom` en `onBeforeUnmount` para evitar fugas de memoria.
 */
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useElementVisibility } from '@/composables/useElementVisibility'

const props = defineProps({
  id: {
    type: String,
    required: true,
  },
  particleCount: {
    type: Number,
    default: 40,
  },
})

const containerRef = ref(null)
const { isVisible } = useElementVisibility(containerRef)
const prefersReducedMotion = ref(false)

let pollInterval = null
let particlesInstance = null
let reducedMotionQuery = null

function findParticlesInstance() {
  if (!Array.isArray(window.pJSDom)) return null
  const entry = window.pJSDom.find((item) => item?.pJS?.canvas?.el?.parentElement?.id === props.id)
  return entry?.pJS ?? null
}

function setAnimationRunning(running) {
  if (!particlesInstance) return

  if (running && !prefersReducedMotion.value) {
    if (!particlesInstance.fn.drawAnimFrame) {
      particlesInstance.fn.vendors.draw()
    }
  } else if (particlesInstance.fn.drawAnimFrame) {
    window.cancelAnimationFrame(particlesInstance.fn.drawAnimFrame)
    particlesInstance.fn.drawAnimFrame = null
  }
}

function destroyParticles() {
  if (pollInterval) {
    clearInterval(pollInterval)
    pollInterval = null
  }

  if (!particlesInstance) {
    particlesInstance = findParticlesInstance()
  }

  if (particlesInstance) {
    if (particlesInstance.fn?.drawAnimFrame) {
      window.cancelAnimationFrame(particlesInstance.fn.drawAnimFrame)
      particlesInstance.fn.drawAnimFrame = null
    }

    const remainingInstances = Array.isArray(window.pJSDom)
      ? window.pJSDom.filter((item) => item?.pJS !== particlesInstance)
      : []

    // `destroypJS()` de particles.js sobrescribe `window.pJSDom = null`, rompiendo futuras
    // inicializaciones (`pJSDom.push`) y borrando referencias a otras instancias activas.
    particlesInstance.fn?.vendors?.destroypJS?.()
    window.pJSDom = remainingInstances
    particlesInstance = null
  }
}

function initParticles() {
  const host = containerRef.value
  if (!host || typeof window.particlesJS !== 'function') return false

  if (!Array.isArray(window.pJSDom)) {
    window.pJSDom = []
  }

  window.particlesJS(props.id, {
    particles: {
      number: {
        value: props.particleCount,
        density: {
          enable: true,
          value_area: 800,
        },
      },
      color: {
        value: '#ffffff',
      },
      shape: {
        type: 'circle',
      },
      opacity: {
        value: 0.5,
      },
      size: {
        value: 3,
        random: true,
        anim: {
          enable: false,
          speed: 40,
          size_min: 0.1,
          sync: false,
        },
      },
      line_linked: {
        enable: true,
        distance: 150,
        color: '#ffffff',
        opacity: 0.4,
        width: 1,
      },
      move: {
        enable: true,
        speed: 1,
        direction: 'none',
        out_mode: 'out',
      },
    },
    interactivity: {
      detect_on: 'canvas',
      events: {
        onclick: {
          enable: true,
          mode: 'push',
        },
      },
      modes: {
        push: {
          particles_nb: 2,
        },
      },
    },
    retina_detect: true,
  })

  particlesInstance = findParticlesInstance()
  setAnimationRunning(isVisible.value)
  return true
}

function handleReducedMotionChange(event) {
  prefersReducedMotion.value = event.matches
  setAnimationRunning(isVisible.value)
}

watch(isVisible, (visible) => {
  setAnimationRunning(visible)
})

onMounted(() => {
  reducedMotionQuery = window.matchMedia?.('(prefers-reduced-motion: reduce)') ?? null
  prefersReducedMotion.value = reducedMotionQuery?.matches ?? false
  reducedMotionQuery?.addEventListener('change', handleReducedMotionChange)

  // `particles.min.js` se carga con `defer` en `index.html`; si aún no ha ejecutado, reintentamos cada 50ms
  if (!initParticles()) {
    pollInterval = setInterval(() => {
      if (initParticles()) {
        clearInterval(pollInterval)
        pollInterval = null
      }
    }, 50)
  }
})

onBeforeUnmount(() => {
  reducedMotionQuery?.removeEventListener('change', handleReducedMotionChange)
  destroyParticles()
})
</script>

<template>
  <div :id="id" ref="containerRef" class="particles-js" aria-hidden="true">
    <canvas class="particles-js-canvas-el"></canvas>
  </div>
</template>

<style lang="scss" scoped>
.particles-js {
  position: absolute;
  width: 100%;
  height: 100%;

  canvas {
    width: 100%;
    height: 100%;
  }
}
</style>
