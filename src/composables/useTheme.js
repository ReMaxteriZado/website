import { computed, ref } from 'vue'

const THEME_STORAGE_KEY = 'theme'
const DARK_MODE_CLASS = 'app-dark'
const SYSTEM_DARK_MEDIA_QUERY = '(prefers-color-scheme: dark)'

function getSavedTheme() {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY)
    if (saved === 'dark' || saved === 'light') return saved
  } catch {
    // Ignore storage access errors
  }
  return null
}

function saveTheme(dark) {
  try {
    localStorage.setItem(THEME_STORAGE_KEY, dark ? 'dark' : 'light')
  } catch {
    // Ignore storage access errors
  }
}

function getSystemPrefersDark() {
  return window.matchMedia?.(SYSTEM_DARK_MEDIA_QUERY).matches ?? false
}

function getInitialTheme() {
  const savedTheme = getSavedTheme()
  if (savedTheme === 'dark') return true
  if (savedTheme === 'light') return false

  return getSystemPrefersDark()
}

const isDarkState = ref(getInitialTheme())
let mediaQueryInitialized = false

function applyTheme(dark) {
  document.documentElement.classList.toggle(DARK_MODE_CLASS, dark)
  document.documentElement.style.colorScheme = dark ? 'dark' : 'light'
}

function setTheme(dark) {
  const nextDark = Boolean(dark)
  isDarkState.value = nextDark
  applyTheme(nextDark)
  saveTheme(nextDark)
}

export function initTheme() {
  isDarkState.value = getInitialTheme()
  applyTheme(isDarkState.value)

  if (mediaQueryInitialized || !window.matchMedia) return
  mediaQueryInitialized = true

  const mediaQuery = window.matchMedia(SYSTEM_DARK_MEDIA_QUERY)
  mediaQuery.addEventListener('change', (event) => {
    // Only follow OS theme changes if the user has not chosen a theme manually
    if (getSavedTheme() !== null) return
    isDarkState.value = event.matches
    applyTheme(event.matches)
  })
}

const isDark = computed({
  get: () => isDarkState.value,
  set: (value) => setTheme(value),
})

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
