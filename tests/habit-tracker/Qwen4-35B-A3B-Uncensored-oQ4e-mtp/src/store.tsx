import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import type { Habit, MoodEntry, ThemeMode } from './types'
import {
  deleteCheckin,
  deleteHabit as dbDeleteHabit,
  loadCheckins,
  loadHabits,
  loadMoods,
  loadTheme,
  putCheckin,
  putHabit,
  putMood,
  putTheme,
} from './lib/db'
import { computeStreaks, type Streaks } from './lib/streaks'
import { todayKey } from './lib/dates'

interface Store {
  ready: boolean
  habits: Habit[]
  /** Schlüssel `${habitId}|${date}` */
  checkins: Set<string>
  moods: Record<string, MoodEntry>
  theme: ThemeMode
  isDark: boolean
  streaks: Record<string, Streaks>
  today: string
  addHabit: (name: string, emoji: string, colorId: string) => Promise<Habit>
  updateHabit: (id: string, name: string, emoji: string, colorId: string) => Promise<void>
  deleteHabit: (id: string) => Promise<void>
  toggleCheckin: (habitId: string, date: string) => Promise<void>
  setMood: (value: number, note?: string) => Promise<void>
  setTheme: (mode: ThemeMode) => Promise<void>
}

const StoreContext = createContext<Store | null>(null)

export function useStore(): Store {
  const store = useContext(StoreContext)
  if (!store) throw new Error('useStore ohne StoreProvider')
  return store
}

let idCounter = 0
function newId(): string {
  idCounter++
  return `h-${Date.now().toString(36)}-${idCounter}`
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false)
  const [habits, setHabits] = useState<Habit[]>([])
  const [checkins, setCheckins] = useState<Set<string>>(new Set())
  const [moods, setMoods] = useState<Record<string, MoodEntry>>({})
  const [theme, setThemeState] = useState<ThemeMode>('system')
  const [systemDark, setSystemDark] = useState(
    () => window.matchMedia('(prefers-color-scheme: dark)').matches,
  )

  const today = todayKey()

  useEffect(() => {
    let alive = true
    Promise.all([loadHabits(), loadCheckins(), loadMoods(), loadTheme()])
      .then(([h, c, m, t]) => {
        if (!alive) return
        setHabits(h)
        setCheckins(new Set(c))
        setMoods(m)
        setThemeState(t)
        setReady(true)
      })
      .catch(() => setReady(true))
    return () => {
      alive = false
    }
  }, [])

  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)')
    const onChange = (e: MediaQueryListEvent) => setSystemDark(e.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  const isDark = theme === 'dark' || (theme === 'system' && systemDark)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark)
    try {
      localStorage.setItem('rhythm-theme', theme)
    } catch {
      // Speicher voll oder blockiert — nicht kritisch
    }
  }, [isDark, theme])

  const streaks = useMemo(() => {
    const out: Record<string, Streaks> = {}
    const byHabit = new Map<string, string[]>()
    for (const key of checkins) {
      const sep = key.indexOf('|')
      const habitId = key.slice(0, sep)
      const date = key.slice(sep + 1)
      const list = byHabit.get(habitId)
      if (list) list.push(date)
      else byHabit.set(habitId, [date])
    }
    for (const habit of habits) {
      out[habit.id] = computeStreaks(byHabit.get(habit.id) ?? [], today)
    }
    return out
  }, [habits, checkins, today])

  const addHabit = useCallback(
    async (name: string, emoji: string, colorId: string) => {
      const habit: Habit = { id: newId(), name, emoji, colorId, createdAt: todayKey() }
      await putHabit(habit)
      setHabits((prev) => [...prev, habit])
      return habit
    },
    [],
  )

  const updateHabit = useCallback(
    async (id: string, name: string, emoji: string, colorId: string) => {
      setHabits((prev) => {
        const next = prev.map((h) => (h.id === id ? { ...h, name, emoji, colorId } : h))
        const updated = next.find((h) => h.id === id)
        if (updated) void putHabit(updated)
        return next
      })
    },
    [],
  )

  const deleteHabit = useCallback(async (id: string) => {
    await dbDeleteHabit(id)
    setHabits((prev) => prev.filter((h) => h.id !== id))
    setCheckins((prev) => {
      const next = new Set<string>()
      for (const key of prev) if (!key.startsWith(`${id}|`)) next.add(key)
      return next
    })
  }, [])

  const toggleCheckin = useCallback(async (habitId: string, date: string) => {
    const key = `${habitId}|${date}`
    setCheckins((prev) => {
      const next = new Set(prev)
      if (next.has(key)) {
        next.delete(key)
        void deleteCheckin(key)
      } else {
        next.add(key)
        void putCheckin(key, habitId, date)
      }
      return next
    })
  }, [])

  const setMood = useCallback(async (value: number, note?: string) => {
    const date = todayKey()
    const entry: MoodEntry = note && note.trim() ? { value, note: note.trim() } : { value }
    await putMood(date, entry)
    setMoods((prev) => ({ ...prev, [date]: entry }))
  }, [])

  const setTheme = useCallback(async (mode: ThemeMode) => {
    setThemeState(mode)
    await putTheme(mode)
  }, [])

  const value: Store = {
    ready,
    habits,
    checkins,
    moods,
    theme,
    isDark,
    streaks,
    today,
    addHabit,
    updateHabit,
    deleteHabit,
    toggleCheckin,
    setMood,
    setTheme,
  }

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}