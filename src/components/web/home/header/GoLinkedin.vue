<script setup>
function goLinkedin() {
  window.open('https://www.linkedin.com/in/aesppal/', '_blank')
}
</script>

<template>
  <div
    @click="goLinkedin()"
    class="linkedin-element hover-element flex gap-3 align-items-center mb-5 w-max px-4 py-2"
  >
    <div class="pi pi-linkedin text-primary text-lg"></div>
    <h3 class="m-0" style="transform: translateY(1px)">Alejandro Espino</h3>
  </div>
</template>

<style lang="scss" scoped>
.linkedin-element {
  border-radius: 10rem;
  background-color: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.2);
  color: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  transition:
    background-color 0.25s ease,
    border-color 0.25s ease;

  h3 {
    font-family: $font-mono;
    font-size: 0.92rem;
    font-weight: 500;
    letter-spacing: 0.04em;
    color: inherit;
  }

  &:hover {
    background-color: rgba(255, 255, 255, 0.14);
    border-color: color-mix(in srgb, $primary 65%, transparent);
  }
}
</style>

<style lang="scss">
.app-dark {
  .linkedin-element {
    background-color: var(--p-content-background);
    border-color: var(--p-primary-color);
    color: var(--p-text-color);

    h3 {
      font-weight: 600;
    }
  }
}
</style>