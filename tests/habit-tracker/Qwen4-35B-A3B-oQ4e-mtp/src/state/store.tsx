import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import type { Habit, MoodEntry, ThemeMode } from '../types'
import {
  deleteHabit as dbDeleteHabit,
  listCheckins,
  listHabits,
  listMoods,
  putHabit,
  setCheckin as dbSetCheckin,
  setMood as dbSetMood,
} from '../lib/db'
import { todayKey } from '../lib/dates'

const THEME_STORAGE_KEY = 'rhythm-theme'

interface StoreValue {
  ready: boolean
  habits: Habit[]
  /** habitId -> Menge erledister Datums-Schlüssel */
  checkins: Map<string, Set<string>>
  moods: Map<string, MoodEntry>
  today: string
  theme: ThemeMode
  setTheme: (mode: ThemeMode) => void
  addHabit: (data: { name: string; emoji: string; color: string }) => Promise<void>
  updateHabit: (id: string, data: { name: string; emoji: string; color: string }) => Promise<void>
  removeHabit: (id: string) => Promise<void>
  toggleCheckin: (habitId: string, date: string) => Promise<void>
  isDone: (habitId: string, date: string) => boolean
  saveMood: (date: string, entry: MoodEntry) => Promise<void>
}

const StoreContext = createContext<StoreValue | null>(null)

function readStoredTheme(): ThemeMode {
  const stored = localStorage.getItem(THEME_STORAGE_KEY)
  return stored === 'light' || stored === 'dark' ? stored : 'system'
}

function prefersDark(): boolean {
  return window.matchMedia('(prefers-color-scheme: dark)').matches
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false)
  const [habits, setHabits] = useState<Habit[]>([])
  const [checkins, setCheckins] = useState<Map<string, Set<string>>>(new Map())
  const [moods, setMoods] = useState<Map<string, MoodEntry>>(new Map())
  const [theme, setThemeState] = useState<ThemeMode>(readStoredTheme)
  const today = todayKey()

  // Daten laden
  useEffect(() => {
    let cancelled = false
    Promise.all([listHabits(), listCheckins(), listMoods()]).then(([h, c, m]) => {
      if (cancelled) return
      setHabits(h)
      const map = new Map<string, Set<string>>()
      for (const entry of c) {
        const set = map.get(entry.habitId) ?? new Set<string>()
        set.add(entry.date)
        map.set(entry.habitId, set)
      }
      setCheckins(map)
      setMoods(new Map(m))
      setReady(true)
    })
    return () => {
      cancelled = true
    }
  }, [])

  // Theme anwenden + auf Systemwechsel reagieren
  useEffect(() => {
    const apply = () => {
      const dark = theme === 'dark' || (theme === 'system' && prefersDark())
      document.documentElement.classList.toggle('dark', dark)
      const meta = document.querySelector('meta[name="theme-color"]')
      if (meta) meta.setAttribute('content', dark ? '#17181a' : '#f7f6f3')
    }
    apply()
    const mq = window.matchMedia('(prefers-color-scheme: dark)')
    mq.addEventListener('change', apply)
    return () => mq.removeEventListener('change', apply)
  }, [theme])

  const setTheme = useCallback((mode: ThemeMode) => {
    localStorage.setItem(THEME_STORAGE_KEY, mode)
    setThemeState(mode)
  }, [])

  const addHabit = useCallback(
    async (data: { name: string; emoji: string; color: string }) => {
      const habit: Habit = {
        id: crypto.randomUUID(),
        name: data.name.trim(),
        emoji: data.emoji,
        color: data.color,
        createdAt: Date.now(),
      }
      await putHabit(habit)
      setHabits((prev) => [...prev, habit])
    },
    [],
  )

  const updateHabit = useCallback(
    async (id: string, data: { name: string; emoji: string; color: string }) => {
      const existing = habits.find((h) => h.id === id)
      if (!existing) return
      const updated: Habit = { ...existing, name: data.name.trim(), emoji: data.emoji, color: data.color }
      await putHabit(updated)
      setHabits((prev) => prev.map((h) => (h.id === id ? updated : h)))
    },
    [habits],
  )

  const removeHabit = useCallback(async (id: string) => {
    await dbDeleteHabit(id)
    setHabits((prev) => prev.filter((h) => h.id !== id))
    setCheckins((prev) => {
      const next = new Map(prev)
      next.delete(id)
      return next
    })
  }, [])

  const toggleCheckin = useCallback(async (habitId: string, date: string) => {
    const current = checkins.get(habitId)
    const done = !(current?.has(date) ?? false)
    await dbSetCheckin(habitId, date, done)
    setCheckins((prev) => {
      const next = new Map(prev)
      const set = new Set(next.get(habitId) ?? [])
      if (done) set.add(date)
      else set.delete(date)
      next.set(habitId, set)
      return next
    })
  }, [checkins])

  const isDone = useCallback(
    (habitId: string, date: string) => checkins.get(habitId)?.has(date) ?? false,
    [checkins],
  )

  const saveMood = useCallback(async (date: string, entry: MoodEntry) => {
    await dbSetMood(date, entry)
    setMoods((prev) => new Map(prev).set(date, entry))
  }, [])

  const value = useMemo<StoreValue>(
    () => ({
      ready,
      habits,
      checkins,
      moods,
      today,
      theme,
      setTheme,
      addHabit,
      updateHabit,
      removeHabit,
      toggleCheckin,
      isDone,
      saveMood,
    }),
    [ready, habits, checkins, moods, today, theme, setTheme, addHabit, updateHabit, removeHabit, toggleCheckin, isDone, saveMood],
  )

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export function useStore(): StoreValue {
  const ctx = useContext(StoreContext)
  if (!ctx) throw new Error('useStore muss innerhalb von StoreProvider verwendet werden')
  return ctx
}
