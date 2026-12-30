<script setup>
import { useI18n } from 'vue-i18n'
import { PROFILE } from '@/config/profile'

const { t } = useI18n()
</script>

<template>
  <a
    :href="PROFILE.social.linkedin"
    target="_blank"
    rel="noopener noreferrer"
    :aria-label="t('header.linkedinAriaLabel')"
    class="linkedin-element hover-element flex gap-3 align-items-center mb-5 w-max px-4 py-2 no-underline"
  >
    <span class="pi pi-linkedin text-primary text-lg" aria-hidden="true"></span>
    <span class="linkedin-name m-0">{{ t('header.linkedin') }}</span>
  </a>
</template>

<style lang="scss" scoped>
.linkedin-element {
  border-radius: 10rem;
  background-color: var(--linkedin-bg);
  border: 1px solid var(--linkedin-border);
  color: var(--linkedin-color);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  text-decoration: none;
  transition:
    background-color 0.25s ease,
    border-color 0.25s ease;

  .linkedin-name {
    font-family: $font-mono;
    font-size: 0.92rem;
    font-weight: var(--linkedin-weight);
    letter-spacing: 0.04em;
    color: inherit;
    transform: translateY(1px);
  }

  &:hover {
    background-color: rgba(255, 255, 255, 0.14);
    border-color: color-mix(in srgb, $primary 65%, transparent);
  }
}
</style>
