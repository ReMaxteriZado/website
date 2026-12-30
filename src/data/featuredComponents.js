import heroPaintableWordsRaw from '@/components/sections/hero/HeroPaintableWords.vue?raw'
import heroScrollIndicatorRaw from '@/components/sections/hero/HeroScrollIndicator.vue?raw'
import appCustomCursorRaw from '@/components/layout/AppCustomCursor.vue?raw'
import { buildShowcasePanels } from '@/utils/sfcExtractor'

/**
 * Componentes destacados del portfolio exhibidos en la sección `#my-github`.
 * Los paneles se construyen de forma inmutable a partir del código fuente real (`?raw`).
 */
export const FEATURED_COMPONENTS = Object.freeze([
  {
    id: 'hero-paintable-words',
    name: 'HeroPaintableWords.vue',
    badge: 'Vue 3',
    descriptionKey: 'github.descriptions.nonTouchableWords',
    goToComponent: '.non-touchable-header',
    initiallyMinimized: false,
    codes: buildShowcasePanels(heroPaintableWordsRaw, [
      { block: 'template', language: 'html' },
      { block: 'style', language: 'scss' },
      { block: 'script', language: 'javascript', fullWidth: true },
    ]),
  },
  {
    id: 'hero-scroll-indicator',
    name: 'HeroScrollIndicator.vue',
    badge: 'Vue 3',
    descriptionKey: 'github.descriptions.scrollDown',
    goToComponent: '.scroll-down',
    initiallyMinimized: true,
    codes: buildShowcasePanels(heroScrollIndicatorRaw, [
      { block: 'template', language: 'html' },
      { block: 'style', language: 'scss' },
      { block: 'script', language: 'javascript', fullWidth: true },
    ]),
  },
  {
    id: 'app-custom-cursor',
    name: 'AppCustomCursor.vue',
    badge: 'Vue 3',
    descriptionKey: 'github.descriptions.followCursor',
    initiallyMinimized: true,
    codes: buildShowcasePanels(appCustomCursorRaw, [
      { block: 'script', language: 'javascript' },
      { block: 'style', language: 'scss' },
    ]),
  },
])
