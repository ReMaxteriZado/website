<script setup>
function goLinkedin() {
  window.open('https://www.linkedin.com/in/aesppal/', '_blank')
}
</script>

<template>
  <div
    @click="goLinkedin()"
    class="linkedin-element hover-element flex gap-3 align-items-center mb-5 w-max border-1 border-primary px-4 py-2"
  >
    <div class="pi pi-linkedin text-primary text-lg"></div>
    <h3 class="m-0" style="transform: translateY(1px)">Alejandro Espino</h3>
  </div>
</template>

<style lang="scss" scoped>
.linkedin-element {
  border-radius: 10rem;
  background-color: var(--p-content-background);
}
</style>