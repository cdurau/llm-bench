export type ThemeMode = 'system' | 'light' | 'dark'

const KEY = 'rhythm-theme'

export function getTheme(): ThemeMode {
  const v = localStorage.getItem(KEY)
  return v === 'light' || v === 'dark' ? v : 'system'
}

function prefersDark(): boolean {
  return window.matchMedia('(prefers-color-scheme: dark)').matches
}

function isDark(): boolean {
  const t = getTheme()
  return t === 'dark' || (t === 'system' && prefersDark())
}

function apply(): void {
  document.documentElement.classList.toggle('dark', isDark())
}

export function setTheme(mode: ThemeMode): void {
  localStorage.setItem(KEY, mode)
  apply()
}

/** Einmalig beim Start: Klasse setzen und auf Systemwechsel reagieren. */
export function initTheme(): void {
  apply()
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
    if (getTheme() === 'system') apply()
  })
}
