<script setup>
import { RouterLink, useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'

const route = useRoute()
const { t } = useI18n()

function goTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

function handleLanguageClick(event, targetLocale, navigate) {
  if (route.params.locale === targetLocale) {
    event.preventDefault()
    return
  }
  navigate(event)
}
</script>

<template>
  <footer id="footer" class="footer section-alt-bg">
    <div class="container footer-container">
      <div class="back-top-section">
        <button class="back-top hover-element flex align-items-center gap-2" type="button" @click="goTop">
          <span>{{ t('home.backToTop') }}</span>
          <i class="pi pi-chevron-up back-top-icon"></i>
        </button>
      </div>

      <div class="languages hidden lg:flex align-items-center gap-3">
        <RouterLink
          v-slot="{ href, navigate }"
          custom
          :to="{ name: 'Home', params: { locale: 'en' }, hash: route.hash }"
        >
          <a
            :href="href"
            class="language hover-element no-underline"
            :class="{ active: route.params.locale === 'en' }"
            hreflang="en"
            rel="alternate"
            @click="(e) => handleLanguageClick(e, 'en', navigate)"
          >
            {{ t('home.language.english') }}
          </a>
        </RouterLink>
        <span class="language-separator" aria-hidden="true">/</span>
        <RouterLink
          v-slot="{ href, navigate }"
          custom
          :to="{ name: 'Home', params: { locale: 'es' }, hash: route.hash }"
        >
          <a
            :href="href"
            class="language hover-element no-underline"
            :class="{ active: route.params.locale === 'es' }"
            hreflang="es"
            rel="alternate"
            @click="(e) => handleLanguageClick(e, 'es', navigate)"
          >
            {{ t('home.language.spanish') }}
          </a>
        </RouterLink>
      </div>

      <div class="icons flex align-items-center gap-3">
        <a
          class="icon-link linkedin hover-element hover-element-fit"
          href="https://www.linkedin.com/in/aesppal/"
          target="_blank"
          rel="noopener noreferrer"
          :aria-label="t('footer.linkedinAlt')"
        >
          <img
            src="@/assets/images/footer/linkedin.png"
            :alt="t('footer.linkedinAlt')"
            width="16"
            height="16"
            loading="lazy"
            decoding="async"
          />
        </a>

        <a
          class="icon-link hover-element hover-element-fit"
          href="mailto:alejandroepx@gmail.com"
          :aria-label="t('footer.emailAlt')"
        >
          <img
            src="@/assets/images/footer/gmail.png"
            :alt="t('footer.emailAlt')"
            width="18"
            height="18"
            loading="lazy"
            decoding="async"
          />
        </a>

        <a
          class="icon-link hover-element hover-element-fit"
          href="https://github.com/ReMaxteriZado"
          target="_blank"
          rel="noopener noreferrer"
          :aria-label="t('footer.githubAlt')"
        >
          <img
            src="@/assets/images/footer/github.png"
            :alt="t('footer.githubAlt')"
            width="18"
            height="18"
            loading="lazy"
            decoding="async"
          />
        </a>

        <a
          class="icon-link hover-element hover-element-fit"
          href="https://wa.me/+34616974171"
          target="_blank"
          rel="noopener noreferrer"
          :aria-label="t('footer.whatsappAlt')"
        >
          <img
            src="@/assets/images/footer/whatsapp.png"
            :alt="t('footer.whatsappAlt')"
            width="18"
            height="18"
            loading="lazy"
            decoding="async"
          />
        </a>
      </div>
    </div>
  </footer>
</template>

<style lang="scss" scoped>
.footer {
  padding: 2.5rem 0;
  border-top: 1px solid var(--p-content-border-color, rgba(0, 0, 0, 0.08));
  transition:
    background-color 0.3s ease,
    border-color 0.3s ease;

  @media (max-width: calc($lg - 1px)) {
    padding: 2rem 0 calc(6.5rem + env(safe-area-inset-bottom, 0px)) 0;
  }

  .footer-container {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 1.5rem;

    @media (min-width: $lg) {
      display: grid;
      grid-template-columns: 1fr auto 1fr;
    }

    @media (max-width: calc($sm - 1px)) {
      flex-direction: column;
    }
  }

  .back-top-section {
    @media (min-width: $lg) {
      justify-self: start;
    }
  }

  .back-top {
    border: 0;
    padding: 0.25rem 0;
    background: transparent;
    color: var(--p-text-color);
    font-family: $font-mono;
    font-size: 0.8rem;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    cursor: none;
    transition: color 0.2s ease;

    .back-top-icon {
      font-size: 0.7rem;
      transition: transform 0.2s ease;
    }

    &:hover {
      .back-top-icon {
        transform: translateY(-2px);
      }
    }
  }

  .languages {
    @media (min-width: $lg) {
      justify-self: center;
    }
  }

  .language {
    border: 0;
    padding: 0.25rem 0;
    color: var(--p-text-muted-color, rgba(0, 0, 0, 0.55));
    background: transparent;
    font-family: $font-mono;
    font-size: 0.8rem;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    cursor: none;
    transition: color 0.2s ease;

    &:hover {
      color: var(--p-text-color);
    }

    &.active {
      color: $primary;
    }
  }

  .language-separator {
    color: var(--p-text-muted-color, rgba(0, 0, 0, 0.35));
    opacity: 0.5;
    font-family: $font-mono;
    font-size: 0.8rem;
    user-select: none;
  }

  .icons {
    @media (min-width: $lg) {
      justify-self: end;
    }

    .icon-link {
      width: 2.625rem;
      height: 2.625rem;
      border-radius: 50%;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      border: 1px solid rgba(0, 0, 0, 0.12);
      background-color: rgba(0, 0, 0, 0.03);
      transition:
        border-color 0.2s ease,
        background-color 0.2s ease,
        transform 0.2s ease;

      img {
        width: 18px;
        height: 18px;
        object-fit: contain;
        filter: invert(1);
        opacity: 0.75;
        transition:
          opacity 0.2s ease,
          filter 0.2s ease;
      }

      &.linkedin img {
        width: 16px;
        height: 16px;
      }

      &:hover {
        border-color: rgba(0, 0, 0, 0.28);
        background-color: rgba(0, 0, 0, 0.06);
        transform: translateY(-2px);

        img {
          opacity: 1;
        }
      }
    }
  }
}
</style>

<style lang="scss">
.app-dark {
  #footer.footer {
    border-top-color: rgba(255, 255, 255, 0.08);

    .icons {
      .icon-link {
        border-color: rgba(255, 255, 255, 0.12);
        background-color: rgba(255, 255, 255, 0.03);

        img {
          filter: none;
          opacity: 0.85;
        }

        &:hover {
          border-color: rgba(255, 255, 255, 0.28);
          background-color: rgba(255, 255, 255, 0.07);

          img {
            opacity: 1;
          }
        }
      }
    }
  }
}
</style>
