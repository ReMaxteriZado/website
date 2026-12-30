import Aura from '@primeuix/themes/aura'
import { definePreset } from '@primeuix/themes'

const PRIMARY_COLOR = 'red'
const SECONDARY_COLOR = 'gray'

/**
 * Preset de PrimeVue basado en Aura con paleta primaria roja y soporte para selector `.app-dark`.
 */
export const auraRedPreset = definePreset(Aura, {
  semantic: {
    primary: {
      50: `{${PRIMARY_COLOR}.50}`,
      100: `{${PRIMARY_COLOR}.100}`,
      200: `{${PRIMARY_COLOR}.200}`,
      300: `{${PRIMARY_COLOR}.300}`,
      400: `{${PRIMARY_COLOR}.400}`,
      500: `{${PRIMARY_COLOR}.500}`,
      600: `{${PRIMARY_COLOR}.600}`,
      700: `{${PRIMARY_COLOR}.700}`,
      800: `{${PRIMARY_COLOR}.800}`,
      900: `{${PRIMARY_COLOR}.900}`,
      950: `{${PRIMARY_COLOR}.950}`,
    },
    colorScheme: {
      light: {
        secondary: {
          color: `{${SECONDARY_COLOR}.800}`,
        },
      },
      dark: {
        secondary: {
          color: `{${SECONDARY_COLOR}.400}`,
        },
      },
    },
  },
})

export const primeVueOptions = {
  theme: {
    preset: auraRedPreset,
    options: {
      darkModeSelector: '.app-dark',
    },
  },
}
