<script setup>
/**
 * DetailModal
 *
 * Responsabilidad: Diálogo accesible a pantalla completa con cortina animada para mostrar
 * el detalle ampliado de habilidades (`knowledge`) y experiencia laboral (`experience`).
 * Comportamiento especial:
 * - Consume estado reactivo desde `useDetailModal` (cambia de idioma en vivo sin cerrar).
 * - Bloquea el scroll del documento (`useBodyScrollLock`) y atrapa el foco/teclado (`useFocusTrap`).
 * - Monta `ParticlesCanvas` bajo `v-if="isOpen"` para no consumir CPU/GPU mientras está cerrado.
 */
import { computed, nextTick, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import ParticlesCanvas from '@/components/ui/ParticlesCanvas.vue'
import { useDetailModal } from '@/composables/useDetailModal'
import { useBodyScrollLock } from '@/composables/useBodyScrollLock'
import { useFocusTrap } from '@/composables/useFocusTrap'
import { useHistoryBackClose } from '@/composables/useHistoryBackClose'
import { calculateDurationParts } from '@/utils/dateRange'

const { t } = useI18n()
const {
  isOpen,
  isExperience,
  section,
  currentIndex,
  sectionTitle,
  items,
  totalItems,
  currentItem,
  nextItem,
  close,
  goToIndex,
  next,
  prev,
} = useDetailModal()

const modalRef = ref(null)
const detailBodyRef = ref(null)

useBodyScrollLock(isOpen)
useHistoryBackClose(isOpen, close)
useFocusTrap({
  containerRef: modalRef,
  isActive: isOpen,
  onEscape: close,
  onNext: next,
  onPrev: prev,
})

const formattedCurrentNumber = computed(() => String(currentIndex.value + 1).padStart(2, '0'))
const formattedTotalNumber = computed(() => String(totalItems.value).padStart(2, '0'))

const experienceDuration = computed(() => {
  if (!isExperience.value || !currentItem.value?.startDate) return ''

  const duration = calculateDurationParts(
    currentItem.value.startDate,
    currentItem.value.isPresent ? null : currentItem.value.endDate,
    currentItem.value.isPresent,
  )
  if (!duration) return ''

  const parts = []
  if (duration.years > 0) {
    parts.push(
      `${duration.years} ${duration.years === 1 ? t('detailView.year') : t('detailView.years')}`,
    )
  }
  if (duration.months > 0) {
    parts.push(
      `${duration.months} ${duration.months === 1 ? t('detailView.month') : t('detailView.months')}`,
    )
  }

  return parts.join(' ')
})

watch([isOpen, currentIndex], ([open]) => {
  if (!open) return
  nextTick(() => {
    if (detailBodyRef.value) {
      detailBodyRef.value.scrollTop = 0
    }
  })
})
</script>

<template>
  <div
    ref="modalRef"
    class="read-more"
    :class="{ animate: isOpen }"
    :role="isOpen ? 'dialog' : undefined"
    :aria-modal="isOpen ? 'true' : undefined"
    :aria-labelledby="isOpen ? 'detail-modal-title' : undefined"
    :aria-hidden="!isOpen"
    tabindex="-1"
  >
    <div class="read-more-curtain" aria-hidden="true">
      <div v-for="n in 4" :key="n" class="read-more-item"></div>
    </div>

    <div v-if="isOpen" class="read-more-particles" aria-hidden="true">
      <ParticlesCanvas id="read-more-particles-js" />
    </div>

    <div v-if="isOpen && currentItem" class="read-more-shell container">
      <header class="detail-header">
        <div class="section-pill">
          <span class="section-pill-dot" aria-hidden="true"></span>
          <span id="detail-modal-title">
            {{ sectionTitle }} &bull; {{ t('detailView.badgeSuffix') }}
          </span>
        </div>

        <div class="header-close-group">
          <span class="esc-hint" aria-hidden="true">ESC</span>
          <button
            type="button"
            class="close-icon-btn hover-element hover-element-without-bg"
            :aria-label="t('detailView.closeDetail')"
            @click="close"
          >
            <i class="pi pi-times" aria-hidden="true"></i>
          </button>
        </div>
      </header>

      <div ref="detailBodyRef" class="detail-body">
        <Transition name="detail-fade" mode="out-in">
          <div :key="`${section}-${currentIndex}`" class="detail-main">
            <div class="detail-logo-wrap">
              <img
                :src="currentItem.imageUrl"
                :alt="currentItem.label"
                decoding="async"
                class="detail-logo"
              />
            </div>

            <div v-if="isExperience" class="detail-meta">
              <h2 class="detail-subtitle">{{ currentItem.subtitle }}</h2>
              <span class="meta-dot" aria-hidden="true">&bull;</span>
              <span class="detail-dates">
                {{ currentItem.startDate }} &mdash; {{ currentItem.endDate }}
              </span>
              <span v-if="experienceDuration" class="duration-badge">
                {{ experienceDuration }}
              </span>
            </div>

            <p class="detail-description">{{ currentItem.description }}</p>

            <div class="detail-actions">
              <button
                type="button"
                class="btn-close-detail hover-element hover-element-without-bg"
                @click="close"
              >
                <i class="pi pi-times" aria-hidden="true"></i>
                <span>{{ t('detailView.closeDetail') }}</span>
              </button>

              <button
                v-if="nextItem"
                type="button"
                class="btn-next-detail hover-element hover-element-without-bg"
                @click="next"
              >
                <span>{{ t('detailView.next') }}: {{ nextItem.label }}</span>
                <i class="pi pi-arrow-right" aria-hidden="true"></i>
              </button>
            </div>
          </div>
        </Transition>
      </div>

      <footer class="detail-footer">
        <div class="footer-meta">
          <span class="footer-item-name">{{ currentItem.label }}</span>
          <span class="footer-separator" aria-hidden="true">/</span>
          <span class="footer-counter">
            {{ formattedCurrentNumber }} {{ t('detailView.of') }} {{ formattedTotalNumber }}
          </span>
        </div>

        <nav v-if="totalItems > 1" class="footer-dots" :aria-label="sectionTitle">
          <button
            v-for="(item, index) in items"
            :key="item.id"
            type="button"
            class="pagination-dot hover-element hover-element-without-bg"
            :class="{ active: index === currentIndex }"
            :aria-label="`${t('detailView.goToItem')} ${item.label}`"
            :aria-current="index === currentIndex ? 'true' : undefined"
            @click="goToIndex(index)"
          ></button>
        </nav>
      </footer>
    </div>
  </div>
</template>

<style lang="scss" scoped>
$detail-bg: #0b0c10;
$detail-accent: #f26d6d;
$detail-accent-hover: #f58282;

.read-more {
  display: none;
  position: fixed;
  inset: 0;
  height: 100%;
  width: 100%;
  overflow: hidden;
  overscroll-behavior: none;
  visibility: hidden;
  pointer-events: none;
  z-index: $read-more-z-index;

  .read-more-curtain {
    position: absolute;
    inset: 0;
    overflow: hidden;
    z-index: $read-more-z-index;
    pointer-events: none;
  }

  .read-more-item {
    height: 25.1%;
    background-color: $detail-bg;
    position: absolute;
    left: 0;
    width: 0;

    &:nth-child(1) {
      top: 0;
    }

    &:nth-child(2) {
      top: 25%;
    }

    &:nth-child(3) {
      top: 50%;
    }

    &:nth-child(4) {
      top: 75%;
    }
  }

  .read-more-particles {
    position: absolute;
    inset: 0;
    overflow: hidden;
    z-index: $read-more-z-index + 1;
    opacity: 0;
    pointer-events: none;
  }

  .read-more-shell {
    position: relative;
    z-index: $read-more-z-index + 2;
    height: 100%;
    max-width: min($container-max-width, 100%);
    overflow: hidden;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    padding-top: calc(2.25rem + env(safe-area-inset-top, 0px));
    padding-bottom: calc(2rem + env(safe-area-inset-bottom, 0px));
    opacity: 0;
    color: #ffffff;

    @media (max-width: calc($sm - 1px)) {
      padding-top: calc(1.5rem + env(safe-area-inset-top, 0px));
      padding-bottom: calc(1.5rem + env(safe-area-inset-bottom, 0px));
    }
  }

  .detail-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    flex-shrink: 0;

    .section-pill {
      display: inline-flex;
      align-items: center;
      gap: 0.6rem;
      min-width: 0;
      padding: 0.45rem 1rem;
      border-radius: 999px;
      background-color: rgba(255, 255, 255, 0.035);
      border: 1px solid rgba(255, 255, 255, 0.12);
      color: rgba(255, 255, 255, 0.88);
      font-family: $font-mono;
      font-size: 0.74rem;
      font-weight: 500;
      letter-spacing: 0.07em;
      text-transform: uppercase;

      .section-pill-dot {
        width: 7px;
        height: 7px;
        border-radius: 50%;
        background-color: $detail-accent;
        flex-shrink: 0;
      }
    }

    .header-close-group {
      display: inline-flex;
      align-items: center;
      gap: 0.85rem;
      flex-shrink: 0;

      .esc-hint {
        font-family: $font-mono;
        font-size: 0.72rem;
        font-weight: 500;
        letter-spacing: 0.1em;
        color: rgba(255, 255, 255, 0.45);

        @media (max-width: calc($sm - 1px)) {
          display: none;
        }
      }

      .close-icon-btn {
        width: 2.5rem;
        height: 2.5rem;
        border-radius: 50%;
        border: 1px solid rgba(255, 255, 255, 0.16);
        background-color: rgba(255, 255, 255, 0.035);
        color: rgba(255, 255, 255, 0.85);
        display: inline-flex;
        align-items: center;
        justify-content: center;
        font-size: 0.9rem;
        transition:
          background-color 0.2s ease,
          border-color 0.2s ease,
          color 0.2s ease;

        &:hover,
        &:focus-visible {
          outline: none;
          background-color: rgba(255, 255, 255, 0.1);
          border-color: rgba(255, 255, 255, 0.35);
          color: #ffffff;
        }
      }
    }
  }

  .detail-body {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    width: 100%;
    max-width: 100%;
    margin-top: 1.5rem;
    padding: 1.25rem 0.5rem 2rem 0;
    overflow-x: hidden;
    overflow-y: auto;
    overscroll-behavior: contain;
    -webkit-overflow-scrolling: touch;
    min-height: 0;
    box-sizing: border-box;

    @media (max-width: calc($sm - 1px)) {
      margin-top: 1.25rem;
      padding: 1.25rem 0.65rem 1.75rem 0;
    }

    .detail-main {
      width: 100%;
      max-width: 60rem;
      min-width: 0;
      margin: auto 0;
      display: flex;
      flex-direction: column;
      align-items: flex-start;
    }

    .detail-logo-wrap {
      margin-bottom: 1.5rem;

      .detail-logo {
        max-height: 4rem;
        max-width: 16rem;
        width: auto;
        height: auto;
        object-fit: contain;
        display: block;

        @media (max-width: calc($sm - 1px)) {
          max-height: 3.25rem;
          max-width: 12rem;
        }
      }
    }

    .detail-meta {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 0.75rem;
      margin-bottom: 1.75rem;

      .detail-subtitle {
        margin: 0;
        font-family: $font-display;
        font-size: 1.25rem;
        font-weight: 700;
        color: #ffffff;
        letter-spacing: -0.01em;

        @media (max-width: calc($sm - 1px)) {
          font-size: 1.1rem;
        }
      }

      .meta-dot {
        color: rgba(255, 255, 255, 0.35);
        font-size: 0.85rem;
      }

      .detail-dates {
        font-family: $font-mono;
        font-size: 0.85rem;
        color: $detail-accent;
        letter-spacing: 0.03em;
        font-variant-numeric: tabular-nums;
      }

      .duration-badge {
        display: inline-flex;
        align-items: center;
        padding: 0.3rem 0.8rem;
        border-radius: 999px;
        border: 1px solid rgba(255, 255, 255, 0.14);
        background-color: rgba(255, 255, 255, 0.035);
        color: rgba(255, 255, 255, 0.72);
        font-family: $font-mono;
        font-size: 0.78rem;
        letter-spacing: 0.02em;
      }
    }

    .detail-description {
      margin: 0;
      max-width: 100%;
      overflow-wrap: break-word;
      font-size: 1.075rem;
      line-height: 1.8;
      color: rgba(255, 255, 255, 0.78);
      font-weight: 400;
      white-space: pre-line;

      @media (max-width: calc($sm - 1px)) {
        font-size: 0.96rem;
        line-height: 1.7;
      }
    }

    .detail-actions {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 0.9rem;
      margin-top: 2.5rem;

      @media (max-width: calc($sm - 1px)) {
        margin-top: 1.75rem;
        width: 100%;
      }

      .btn-close-detail,
      .btn-next-detail {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 0.65rem;
        padding: 0.85rem 1.5rem;
        border-radius: 0.25rem;
        font-family: $font-display;
        font-size: 0.9rem;
        transition:
          background-color 0.2s ease,
          border-color 0.2s ease,
          color 0.2s ease;

        i {
          font-size: 0.8rem;
          transition: transform 0.2s ease;
        }
      }

      .btn-close-detail {
        border: 1px solid transparent;
        background-color: $detail-accent;
        color: #111318;
        font-weight: 700;

        &:hover,
        &:focus-visible {
          outline: none;
          background-color: $detail-accent-hover;
        }
      }

      .btn-next-detail {
        border: 1px solid rgba(255, 255, 255, 0.16);
        background-color: rgba(255, 255, 255, 0.04);
        color: #f1f5f9;
        font-weight: 600;

        &:hover,
        &:focus-visible {
          outline: none;
          background-color: rgba(255, 255, 255, 0.09);
          border-color: rgba(255, 255, 255, 0.32);

          i {
            transform: translateX(3px);
          }
        }
      }
    }
  }

  .detail-footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    padding-top: 1.5rem;
    border-top: 1px solid rgba(255, 255, 255, 0.08);
    flex-shrink: 0;

    @media (max-width: calc($sm - 1px)) {
      flex-direction: column;
      align-items: flex-start;
      gap: 0.85rem;
      padding-top: 1.15rem;
    }

    .footer-meta {
      display: inline-flex;
      align-items: center;
      gap: 0.65rem;
      font-family: $font-mono;
      font-size: 0.78rem;
      letter-spacing: 0.09em;
      text-transform: uppercase;

      .footer-item-name {
        color: rgba(255, 255, 255, 0.5);
      }

      .footer-separator {
        color: rgba(255, 255, 255, 0.22);
      }

      .footer-counter {
        color: rgba(255, 255, 255, 0.82);
        font-variant-numeric: tabular-nums;
      }
    }

    .footer-dots {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;

      .pagination-dot {
        width: 8px;
        height: 8px;
        padding: 0;
        border: none;
        border-radius: 999px;
        background-color: rgba(255, 255, 255, 0.24);
        transition:
          width 0.3s cubic-bezier(0.4, 0, 0.2, 1),
          background-color 0.25s ease;

        &:hover,
        &:focus-visible {
          outline: none;
          background-color: rgba(255, 255, 255, 0.52);
        }

        &.active {
          width: 28px;
          background-color: $detail-accent;
        }
      }
    }
  }

  .detail-fade-enter-active,
  .detail-fade-leave-active {
    transition:
      opacity 0.22s ease,
      transform 0.22s ease;
  }

  .detail-fade-enter-from {
    opacity: 0;
    transform: translateY(8px);
  }

  .detail-fade-leave-to {
    opacity: 0;
    transform: translateY(-8px);
  }

  &.animate {
    display: block;
    visibility: visible;
    pointer-events: auto;

    @keyframes curtainExpand {
      from {
        width: 0;
      }

      to {
        width: 100%;
      }
    }

    @keyframes shellFadeIn {
      from {
        opacity: 0;
      }

      to {
        opacity: 1;
      }
    }

    @keyframes particlesFadeIn {
      from {
        opacity: 0;
      }

      to {
        opacity: 0.38;
      }
    }

    .read-more-item {
      animation: curtainExpand 0.85s cubic-bezier(0.65, 0, 0.35, 1) forwards;

      &:nth-child(1) {
        animation-delay: 0s;
      }

      &:nth-child(2) {
        animation-delay: 0.14s;
      }

      &:nth-child(3) {
        animation-delay: 0.28s;
      }

      &:nth-child(4) {
        animation-delay: 0.42s;
      }
    }

    .read-more-shell {
      animation: shellFadeIn 0.45s ease forwards;
      animation-delay: 0.95s;
    }

    .read-more-particles {
      animation: particlesFadeIn 0.6s ease forwards;
      animation-delay: 0.95s;
    }

    @media (prefers-reduced-motion: reduce) {
      .read-more-item {
        animation: none;
        width: 100%;
      }

      .read-more-shell {
        animation: none;
        opacity: 1;
      }

      .read-more-particles {
        animation: none;
        opacity: 0.25;
      }
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .detail-fade-enter-active,
    .detail-fade-leave-active {
      transition: opacity 0.12s ease;
    }

    .detail-fade-enter-from,
    .detail-fade-leave-to {
      transform: none;
    }
  }
}
</style>
