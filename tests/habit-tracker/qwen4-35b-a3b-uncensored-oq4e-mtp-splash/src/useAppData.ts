import { useCallback, useEffect, useState } from 'react'
import * as db from './db'
import { todayKey } from './dates'
import type { Checkin, Habit, Mood, ThemeMode } from './types'

export interface AppData {
  habits: Habit[]
  checkins: Checkin[]
  moods: Mood[]
  theme: ThemeMode
  loading: boolean
  addHabit: (name: string, emoji: string, color: string) => Promise<void>
  updateHabit: (habit: Habit) => Promise<void>
  removeHabit: (id: string) => Promise<void>
  toggleCheckin: (habitId: string, date: string) => Promise<void>
  setMood: (value: 1 | 2 | 3 | 4 | 5, note?: string) => Promise<void>
  setTheme: (theme: ThemeMode) => Promise<void>
}

export function useAppData(): AppData {
  const [habits, setHabits] = useState<Habit[]>([])
  const [checkins, setCheckins] = useState<Checkin[]>([])
  const [moods, setMoods] = useState<Mood[]>([])
  const [theme, setThemeState] = useState<ThemeMode>('system')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let cancelled = false
    Promise.all([db.getAllHabits(), db.getAllCheckins(), db.getAllMoods(), db.getTheme()]).then(
      ([h, c, m, t]) => {
        if (cancelled) return
        setHabits(h)
        setCheckins(c)
        setMoods(m)
        setThemeState(t)
        setLoading(false)
      },
    )
    return () => {
      cancelled = true
    }
  }, [])

  // Dark-Klasse auf <html> halten; folgt dem System, wenn theme = "system".
  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)')
    const apply = () => {
      const dark = theme === 'dark' || (theme === 'system' && media.matches)
      document.documentElement.classList.toggle('dark', dark)
    }
    apply()
    media.addEventListener('change', apply)
    return () => media.removeEventListener('change', apply)
  }, [theme])

  const addHabit = useCallback(async (name: string, emoji: string, color: string) => {
    const habit: Habit = {
      id: crypto.randomUUID(),
      name,
      emoji,
      color,
      createdAt: new Date().toISOString(),
    }
    setHabits((prev) => [...prev, habit])
    await db.putHabit(habit)
  }, [])

  const updateHabit = useCallback(async (habit: Habit) => {
    setHabits((prev) => prev.map((h) => (h.id === habit.id ? habit : h)))
    await db.putHabit(habit)
  }, [])

  const removeHabit = useCallback(async (id: string) => {
    setHabits((prev) => prev.filter((h) => h.id !== id))
    setCheckins((prev) => prev.filter((c) => c.habitId !== id))
    await db.deleteHabit(id)
  }, [])

  const toggleCheckin = useCallback(async (habitId: string, date: string) => {
    const existing = checkins.find((c) => c.habitId === habitId && c.date === date)
    if (existing) {
      setCheckins((prev) => prev.filter((c) => c !== existing))
      await db.deleteCheckin(existing)
    } else {
      const c: Checkin = { habitId, date }
      setCheckins((prev) => [...prev, c])
      await db.putCheckin(c)
    }
  }, [checkins])

  const setMood = useCallback(
    async (value: 1 | 2 | 3 | 4 | 5, note?: string) => {
      const mood: Mood = { date: todayKey(), value, note }
      setMoods((prev) => [...prev.filter((m) => m.date !== mood.date), mood])
      await db.putMood(mood)
    },
    [],
  )

  const setTheme = useCallback(async (t: ThemeMode) => {
    setThemeState(t)
    await db.setTheme(t)
  }, [])

  return {
    habits,
    checkins,
    moods,
    theme,
    loading,
    addHabit,
    updateHabit,
    removeHabit,
    toggleCheckin,
    setMood,
    setTheme,
  }
}