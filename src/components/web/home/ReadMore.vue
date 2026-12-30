<script setup>
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import { useStore } from 'vuex'
import { useI18n } from 'vue-i18n'

import ParticlesAnimation from '@/components/web/home/header/ParticlesAnimation.vue'

const store = useStore()
const { t } = useI18n()

const detailBodyRef = ref(null)
let isScrollLocked = false
let savedScrollY = 0

const readMore = computed(() => store.state.readMore)
const items = computed(() => readMore.value?.items ?? [])
const currentIndex = computed(() => readMore.value?.currentIndex ?? 0)
const currentItem = computed(() => items.value[currentIndex.value] ?? null)
const totalItems = computed(() => items.value.length)
const isExperience = computed(() => readMore.value?.section === 'experience')

const nextIndex = computed(() => {
  if (totalItems.value <= 1) return 0
  return (currentIndex.value + 1) % totalItems.value
})

const nextItem = computed(() => {
  if (totalItems.value <= 1) return null
  return items.value[nextIndex.value] ?? null
})

const formattedCurrentNumber = computed(() => String(currentIndex.value + 1).padStart(2, '0'))
const formattedTotalNumber = computed(() => String(totalItems.value).padStart(2, '0'))

const experienceDuration = computed(() => {
  if (!isExperience.value || !currentItem.value?.startDate) return ''

  const [startYear, startMonth] = currentItem.value.startDate.split('-').map(Number)
  let endYear
  let endMonth

  if (currentItem.value.isPresent) {
    const now = new Date()
    endYear = now.getFullYear()
    endMonth = now.getMonth() + 1
  } else if (currentItem.value.endDate) {
    ;[endYear, endMonth] = currentItem.value.endDate.split('-').map(Number)
  } else {
    return ''
  }

  const totalMonths = Math.max(1, (endYear - startYear) * 12 + (endMonth - startMonth) + 1)
  const years = Math.floor(totalMonths / 12)
  const months = totalMonths % 12

  const parts = []
  if (years > 0) {
    parts.push(`${years} ${years === 1 ? t('detailView.year') : t('detailView.years')}`)
  }
  if (months > 0) {
    parts.push(`${months} ${months === 1 ? t('detailView.month') : t('detailView.months')}`)
  }

  return parts.join(' ')
})

function lockBodyScroll() {
  if (isScrollLocked) return

  savedScrollY = window.scrollY || document.documentElement.scrollTop || 0
  const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth

  document.documentElement.style.overflow = 'hidden'
  document.documentElement.style.overscrollBehavior = 'none'

  document.body.style.position = 'fixed'
  document.body.style.top = `-${savedScrollY}px`
  document.body.style.left = '0'
  document.body.style.right = '0'
  document.body.style.width = '100%'
  document.body.style.overflow = 'hidden'
  document.body.style.overscrollBehavior = 'none'

  if (scrollbarWidth > 0) {
    document.body.style.paddingRight = `${scrollbarWidth}px`
  }

  isScrollLocked = true
}

function unlockBodyScroll() {
  if (!isScrollLocked) return

  const scrollYToRestore = savedScrollY

  document.documentElement.style.overflow = ''
  document.documentElement.style.overscrollBehavior = ''

  document.body.style.position = ''
  document.body.style.top = ''
  document.body.style.left = ''
  document.body.style.right = ''
  document.body.style.width = ''
  document.body.style.overflow = ''
  document.body.style.overscrollBehavior = ''
  document.body.style.paddingRight = ''

  const prevHtmlScrollBehavior = document.documentElement.style.scrollBehavior
  const prevBodyScrollBehavior = document.body.style.scrollBehavior
  document.documentElement.style.scrollBehavior = 'auto'
  document.body.style.scrollBehavior = 'auto'
  window.scrollTo(0, scrollYToRestore)
  document.documentElement.style.scrollBehavior = prevHtmlScrollBehavior
  document.body.style.scrollBehavior = prevBodyScrollBehavior

  isScrollLocked = false
}

function closeReadMore() {
  store.commit('setReadMore', null)
}

function goToIndex(index) {
  store.commit('setReadMoreIndex', index)
}

function goToNext() {
  if (totalItems.value <= 1) return
  goToIndex(currentIndex.value + 1)
}

function goToPrev() {
  if (totalItems.value <= 1) return
  goToIndex(currentIndex.value - 1)
}

function onKeyDown(event) {
  if (!readMore.value) return

  if (event.key === 'Escape') {
    closeReadMore()
  } else if (event.key === 'ArrowRight') {
    goToNext()
  } else if (event.key === 'ArrowLeft') {
    goToPrev()
  }
}

watch(
  () => Boolean(readMore.value),
  (isOpen) => {
    if (isOpen) {
      lockBodyScroll()
      nextTick(() => {
        if (detailBodyRef.value) {
          detailBodyRef.value.scrollTop = 0
        }
      })
    } else {
      unlockBodyScroll()
    }
  },
  { immediate: true },
)

watch(currentIndex, () => {
  nextTick(() => {
    if (detailBodyRef.value) {
      detailBodyRef.value.scrollTop = 0
    }
  })
})

onMounted(() => {
  window.addEventListener('keydown', onKeyDown)
})

onUnmounted(() => {
  window.removeEventListener('keydown', onKeyDown)
  unlockBodyScroll()
})
</script>

<template>
  <div
    class="read-more"
    :class="{ animate: Boolean(readMore) }"
    role="dialog"
    aria-modal="true"
    :aria-hidden="!readMore"
  >
    <div class="read-more-curtain" aria-hidden="true">
      <div v-for="n in 4" :key="n" class="read-more-item"></div>
    </div>

    <div class="read-more-particles" aria-hidden="true">
      <ParticlesAnimation id="read-more-particles-js" />
    </div>

    <div v-if="readMore && currentItem" class="read-more-shell container">
      <header class="detail-header">
        <div class="section-pill">
          <span class="section-pill-dot" aria-hidden="true"></span>
          <span>{{ readMore.sectionTitle }} &bull; {{ t('detailView.badgeSuffix') }}</span>
        </div>

        <div class="header-close-group">
          <span class="esc-hint" aria-hidden="true">ESC</span>
          <button
            type="button"
            class="close-icon-btn hover-element hover-element-without-bg"
            :aria-label="t('detailView.closeDetail')"
            @click="closeReadMore"
          >
            <i class="pi pi-times"></i>
          </button>
        </div>
      </header>

      <div ref="detailBodyRef" class="detail-body">
        <Transition name="detail-fade" mode="out-in">
          <div :key="`${readMore.section}-${currentIndex}`" class="detail-main">
            <div class="detail-logo-wrap">
              <img
                :src="currentItem.getImageUrl(currentItem.image, true)"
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
                @click="closeReadMore"
              >
                <i class="pi pi-times"></i>
                <span>{{ t('detailView.closeDetail') }}</span>
              </button>

              <button
                v-if="nextItem"
                type="button"
                class="btn-next-detail hover-element hover-element-without-bg"
                @click="goToNext"
              >
                <span>{{ t('detailView.next') }}: {{ nextItem.label }}</span>
                <i class="pi pi-arrow-right"></i>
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

        <nav
          v-if="totalItems > 1"
          class="footer-dots"
          :aria-label="readMore.sectionTitle"
        >
          <button
            v-for="(item, index) in items"
            :key="item.label"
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
  }
}
</style>
