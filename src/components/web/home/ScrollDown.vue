<script setup>
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
const textRef = ref(null)

const rotatingChars = computed(() => {
  const segment = `\u00A0\u00A0${t('home.scrollDown')}\u00A0\u00A0`
  return segment.repeat(4).split('')
})

const charAngle = computed(() => 360 / rotatingChars.value.length)

let rotationInterval = null
let holdInterval = null
let removeScrollListener = null

onMounted(() => {
  const text = textRef.value

  if (text) {
    let lastScrollTop = 0
    let currentRotation = 0
    let rotationMultiplier = 1

    // Rotate text by default
    rotationInterval = setInterval(() => {
      text.style.transform = `rotate(${currentRotation}deg)`
      currentRotation += 0.3 * rotationMultiplier
    }, 1000 / 60)

    window.addEventListener('scroll', increaseRotation, { passive: true })
    removeScrollListener = () => window.removeEventListener('scroll', increaseRotation)

    text.addEventListener('click', () => {
      rotationMultiplier += 50

      setTimeout(() => {
        rotationMultiplier = 1
      }, 100)
    })

    text.addEventListener('mousedown', touchOrMouseDown)
    text.addEventListener('touchstart', touchOrMouseDown)
    text.addEventListener('mouseup', resetRotation)
    text.addEventListener('touchend', resetRotation)
    text.addEventListener('mouseleave', resetRotation)

    function touchOrMouseDown() {
      holdInterval = setInterval(() => {
        if (rotationMultiplier > 50) return
        rotationMultiplier += 3
      }, 50)
    }

    function resetRotation() {
      clearInterval(holdInterval)
      rotationMultiplier = 1
    }

    function increaseRotation() {
      let currentScroll = window.scrollY

      if (currentScroll > lastScrollTop) {
        currentRotation += 1 * rotationMultiplier
        text.style.transform = `rotate(${currentRotation}deg)`
      }

      lastScrollTop = currentScroll <= 0 ? 0 : currentScroll
    }
  }
})

onUnmounted(() => {
  clearInterval(rotationInterval)
  clearInterval(holdInterval)
  if (removeScrollListener) removeScrollListener()
})
</script>

<template>
  <div class="scroll-down hover-element" aria-hidden="true">
    <div class="ring"></div>
    <div class="rotating-text">
      <div ref="textRef" class="text">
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
    border: 40px solid;
    border-color: $primary;
  }

  .rotating-text {
    width: calc($max-size - $rotating-size);
    height: calc($max-size - $rotating-size);
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);

    .text {
      position: absolute;
      width: 100%;
      height: 100%;
      font-family: $font-mono;
      color: white;
      font-size: 16px;
      transition: all 0.2s ease-out;

      :deep(span) {
        position: absolute;
        left: 50%;
        font-size: 1.2em;
        transform-origin: 0 calc(($max-size - $rotating-size) / 2);
      }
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
