import { useEffect, useState } from 'react'

export type ThemeMode = 'system' | 'light' | 'dark'

const STORAGE_KEY = 'rhythm-theme'

export function loadThemeMode(): ThemeMode {
  const saved = localStorage.getItem(STORAGE_KEY)
  return saved === 'light' || saved === 'dark' || saved === 'system' ? saved : 'system'
}

export function useTheme() {
  const [mode, setMode] = useState<ThemeMode>(loadThemeMode)
  const [dark, setDark] = useState(
    () => mode === 'dark' || window.matchMedia('(prefers-color-scheme: dark)').matches,
  )

  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)')
    const apply = () => {
      const isDark = mode === 'dark' || (mode === 'system' && media.matches)
      setDark(isDark)
      document.documentElement.classList.toggle('dark', isDark)
      document
        .querySelector('meta[name="theme-color"]')
        ?.setAttribute('content', isDark ? '#191918' : '#f7f6f3')
    }
    apply()
    media.addEventListener('change', apply)
    return () => media.removeEventListener('change', apply)
  }, [mode])

  const update = (next: ThemeMode) => {
    localStorage.setItem(STORAGE_KEY, next)
    setMode(next)
  }

  return { mode, dark, setMode: update }
}