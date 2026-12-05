import { useEffect, useState } from 'react'
import BottomNav, { type Tab } from './components/BottomNav'
import SettingsScreen from './components/SettingsScreen'
import TodayScreen from './components/TodayScreen'
import WeekScreen from './components/WeekScreen'
import { loadTheme, persistTheme } from './db'
import { useTracker } from './tracker'
import type { ThemePreference } from './types'

const LIGHT_META = '#F7F6F3'
const DARK_META = '#191817'

export default function App() {
  const [tab, setTab] = useState<Tab>('today')
  const [theme, setTheme] = useState<ThemePreference>('system')
  const [systemDark, setSystemDark] = useState(() =>
    window.matchMedia('(prefers-color-scheme: dark)').matches,
  )
  const tracker = useTracker()

  useEffect(() => {
    loadTheme()
      .then((saved) => {
        if (saved) setTheme(saved)
      })
      .catch(() => {
        /* bleibt bei Systemstandard */
      })
  }, [])

  useEffect(() => {
    const query = window.matchMedia('(prefers-color-scheme: dark)')
    const listener = (event: MediaQueryListEvent) => setSystemDark(event.matches)
    query.addEventListener('change', listener)
    return () => query.removeEventListener('change', listener)
  }, [])

  const isDark = theme === 'dark' || (theme === 'system' && systemDark)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark)
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', isDark ? DARK_META : LIGHT_META)
  }, [isDark])

  const changeTheme = (preference: ThemePreference) => {
    setTheme(preference)
    persistTheme(preference).catch(() => {
      /* Theme gilt für die aktuelle Sitzung, auch ohne Speicher */

    })
    try {
      localStorage.setItem('rhythm-theme', preference)
    } catch {
      /* Speicher nicht verfügbar – keine Auswirkung auf die Funktion */
    }
  }

  if (!tracker.ready) {
    return (
      <div className="flex min-h-dvh items-center justify-center">
        <div className="h-8 w-8 animate-pulse rounded-full bg-line" aria-hidden />
      </div>
    )
  }

  return (
    <div className="min-h-dvh">
      <main className="mx-auto w-full max-w-md px-4 pb-28 pt-8">
        {tab === 'today' && <TodayScreen tracker={tracker} />}
        {tab === 'week' && <WeekScreen tracker={tracker} isDark={isDark} />}
        {tab === 'settings' && (
          <SettingsScreen theme={theme} onThemeChange={changeTheme} />
        )}
      </main>
      <BottomNav tab={tab} onChange={setTab} />
    </div>
  )
}
