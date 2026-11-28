export const themeOptions = ['light', 'dark', 'system']
export const themeStorageKey = 'asl-theme'

export function readTheme() {
  if (typeof window === 'undefined') return 'system'
  const stored = window.localStorage?.getItem(themeStorageKey)
  return themeOptions.includes(stored) ? stored : 'system'
}

export function resolveTheme(theme) {
  if (theme !== 'system') return theme
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export function applyTheme(theme, persist = true) {
  const resolved = resolveTheme(theme)
  document.documentElement.classList.toggle('dark', resolved === 'dark')
  document.documentElement.style.colorScheme = resolved
  if (!persist) return
  try {
    window.localStorage?.setItem(themeStorageKey, theme)
  } catch {
    /* private mode or blocked storage: the in-memory theme still applies */
  }
}
