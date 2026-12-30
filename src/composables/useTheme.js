import { computed, ref } from 'vue'

const THEME_STORAGE_KEY = 'theme'
const DARK_MODE_CLASS = 'app-dark'
const SYSTEM_DARK_MEDIA_QUERY = '(prefers-color-scheme: dark)'

// Se inicializa en `false` y se hidrata en `initTheme()` para no acceder a `window`/`localStorage` al importar el módulo
const isDarkState = ref(false)
let mediaQueryInitialized = false

function getSavedTheme() {
  if (typeof window === 'undefined') return null
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY)
    if (saved === 'dark' || saved === 'light') return saved
  } catch {
    // Ignore storage access errors
  }
  return null
}

function saveTheme(dark) {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, dark ? 'dark' : 'light')
  } catch {
    // Ignore storage access errors
  }
}

function getSystemPrefersDark() {
  if (typeof window === 'undefined') return false
  return window.matchMedia?.(SYSTEM_DARK_MEDIA_QUERY).matches ?? false
}

function resolveInitialTheme() {
  const savedTheme = getSavedTheme()
  if (savedTheme === 'dark') return true
  if (savedTheme === 'light') return false

  return getSystemPrefersDark()
}

function applyTheme(dark) {
  if (typeof document === 'undefined') return
  document.documentElement.classList.toggle(DARK_MODE_CLASS, dark)
  document.documentElement.style.colorScheme = dark ? 'dark' : 'light'
}

function setTheme(dark) {
  const nextDark = Boolean(dark)
  isDarkState.value = nextDark
  applyTheme(nextDark)
  saveTheme(nextDark)
}

/**
 * Inicializa el tema claro/oscuro leyendo `localStorage` o la preferencia del sistema,
 * y suscribe cambios del SO mientras el usuario no haya elegido un tema manual.
 */
export function initTheme() {
  isDarkState.value = resolveInitialTheme()
  applyTheme(isDarkState.value)

  if (mediaQueryInitialized || typeof window === 'undefined' || !window.matchMedia) return
  mediaQueryInitialized = true

  const mediaQuery = window.matchMedia(SYSTEM_DARK_MEDIA_QUERY)
  mediaQuery.addEventListener('change', (event) => {
    // Solo seguir cambios del SO si el usuario no ha fijado una preferencia manual
    if (getSavedTheme() !== null) return
    isDarkState.value = event.matches
    applyTheme(event.matches)
  })
}

const isDark = computed({
  get: () => isDarkState.value,
  set: (value) => setTheme(value),
})

/**
 * Composable reactivo para consultar y alternar el tema de la aplicación.
 *
 * @returns {{ isDark: import('vue').WritableComputedRef<boolean>, toggleTheme: () => void, setTheme: (dark: boolean) => void }}
 */
export function useTheme() {
  function toggleTheme() {
    setTheme(!isDarkState.value)
  }

  return {
    isDark,
    toggleTheme,
    setTheme,
  }
}
