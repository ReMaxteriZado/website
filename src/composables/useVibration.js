const DEFAULT_VIBRATION_PATTERN = 15

const DEFAULT_BUTTON_SELECTOR = [
  'button',
  'a[href]',
  '[role="button"]',
  '[role="switch"]',
  'input[type="button"]',
  'input[type="submit"]',
  'input[type="reset"]',
  '.p-button',
  '.p-toggleswitch',
  '[data-vibrate]',
].join(', ')

let cleanupListener = null

export function isVibrationSupported() {
  return typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function'
}

export function vibrate(pattern = DEFAULT_VIBRATION_PATTERN) {
  if (!isVibrationSupported()) return false

  try {
    return navigator.vibrate(pattern)
  } catch {
    return false
  }
}

function parseVibrationPattern(rawValue, fallback) {
  if (!rawValue) return fallback

  const parts = rawValue
    .split(',')
    .map((part) => Number(part.trim()))
    .filter((num) => Number.isFinite(num) && num >= 0)

  if (parts.length === 0) return fallback
  return parts.length === 1 ? parts[0] : parts
}

function isDisabledElement(element) {
  return Boolean(
    element.disabled ||
      element.getAttribute('aria-disabled') === 'true' ||
      element.classList.contains('p-disabled'),
  )
}

export function initButtonVibration({
  pattern = DEFAULT_VIBRATION_PATTERN,
  selector = DEFAULT_BUTTON_SELECTOR,
} = {}) {
  if (cleanupListener) {
    cleanupListener()
    cleanupListener = null
  }

  if (typeof document === 'undefined' || !isVibrationSupported()) {
    return () => {}
  }

  function handleClick(event) {
    if (!event.isTrusted) return

    const target = event.target
    if (!(target instanceof Element)) return
    if (target.closest('[data-no-vibrate]')) return

    const button = target.closest(selector)
    if (!button || isDisabledElement(button)) return

    const customPattern = button.hasAttribute('data-vibrate')
      ? parseVibrationPattern(button.getAttribute('data-vibrate'), pattern)
      : pattern

    vibrate(customPattern)
  }

  document.addEventListener('click', handleClick, { capture: true, passive: true })

  cleanupListener = () => {
    document.removeEventListener('click', handleClick, { capture: true })
    cleanupListener = null
  }

  return cleanupListener
}

export function useVibration() {
  return {
    isSupported: isVibrationSupported(),
    vibrate,
  }
}
