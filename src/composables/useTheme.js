import { ref, watch } from 'vue'

const THEME_STORAGE_KEY = 'theme'
const DARK_MODE_CLASS = 'app-dark'

function getInitialTheme() {
  const savedTheme = localStorage.getItem(THEME_STORAGE_KEY)
  if (savedTheme === 'dark') return true
  if (savedTheme === 'light') return false

  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false
}

const isDark = ref(getInitialTheme())

function applyTheme(dark) {
  document.documentElement.classList.toggle(DARK_MODE_CLASS, dark)
}

export function initTheme() {
  applyTheme(isDark.value)
}

watch(isDark, (dark) => {
  applyTheme(dark)
  localStorage.setItem(THEME_STORAGE_KEY, dark ? 'dark' : 'light')
})

export function useTheme() {
  function toggleTheme() {
    isDark.value = !isDark.value
  }

  return {
    isDark,
    toggleTheme,
  }
}
