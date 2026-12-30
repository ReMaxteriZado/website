<script setup>
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
</script>

<template>
  <a
    href="https://www.linkedin.com/in/aesppal/"
    target="_blank"
    rel="noopener noreferrer"
    :aria-label="t('header.linkedinAriaLabel')"
    class="linkedin-element hover-element flex gap-3 align-items-center mb-5 w-max px-4 py-2 no-underline"
  >
    <span class="pi pi-linkedin text-primary text-lg" aria-hidden="true"></span>
    <span class="linkedin-name m-0" style="transform: translateY(1px)">{{
      t('header.linkedin')
    }}</span>
  </a>
</template>

<style lang="scss" scoped>
.linkedin-element {
  border-radius: 10rem;
  background-color: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.2);
  color: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  text-decoration: none;
  transition:
    background-color 0.25s ease,
    border-color 0.25s ease;

  .linkedin-name {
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

    .linkedin-name {
      font-weight: 600;
    }
  }
}
</style>
