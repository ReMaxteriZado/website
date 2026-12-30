<script setup>
// https://github.com/VincentGarreau/particles.js/
import { onMounted, onUnmounted } from 'vue'

const props = defineProps({
  id: {
    type: String,
    required: true,
  },
})

let interval = null

onMounted(() => {
  const initParticles = () => {
    const particlesJsDom = document.getElementById(props.id)
    if (!particlesJsDom || typeof window.particlesJS !== 'function') return false

    window.particlesJS(props.id, {
      particles: {
        number: {
          value: 40,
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

    return true
  }

  if (!initParticles()) {
    interval = setInterval(() => {
      if (initParticles()) {
        clearInterval(interval)
        interval = null
      }
    }, 50)
  }
})

onUnmounted(() => {
  if (interval) {
    clearInterval(interval)
    interval = null
  }
})
</script>

<template>
  <div :id="id" class="particles-js" aria-hidden="true">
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
