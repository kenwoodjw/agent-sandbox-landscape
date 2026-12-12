export const themeOptions = ['light', 'dark', 'system']
export const themeStorageKey = 'asl-theme'
export const defaultPalette = 'cobalt'
export const palettes = [
  { id: defaultPalette, zh: '钴蓝', en: 'Cobalt' },
  { id: 'ember', zh: '陶土橙', en: 'Terracotta' },
  { id: 'iris', zh: '鸢尾紫', en: 'Iris' },
  { id: 'berry', zh: '莓果红', en: 'Berry' },
  { id: 'graphite', zh: '石墨黑', en: 'Graphite' },
]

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
