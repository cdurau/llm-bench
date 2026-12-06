import { useCallback, useEffect, useMemo, useState } from 'react'
import * as db from '../lib/db'
import { todayKey } from '../lib/dates'
import { computeStreaks } from '../lib/streaks'
import type { Habit, HabitInput, HabitStreaks, MoodEntry, ThemeMode } from '../lib/types'

export interface RhythmApi {
  ready: boolean
  habits: Habit[]
  moods: Record<string, MoodEntry>
  theme: ThemeMode
  today: string
  doneCountToday: number
  completionCount: number
  moodDayCount: number
  streaksOf: (habitId: string) => HabitStreaks
  isDone: (habitId: string, date?: string) => boolean
  addHabit: (input: HabitInput) => Promise<void>
  updateHabit: (id: string, input: HabitInput) => Promise<void>
  deleteHabit: (id: string) => Promise<void>
  toggleToday: (habitId: string) => Promise<void>
  saveMood: (value: number) => Promise<void>
  saveMoodNote: (note: string) => Promise<void>
  setTheme: (theme: ThemeMode) => void
}

export function useRhythm(): RhythmApi {
  const [ready, setReady] = useState(false)
  const [habits, setHabits] = useState<Habit[]>([])
  const [completions, setCompletions] = useState<Map<string, Set<string>>>(() => new Map())
  const [moods, setMoods] = useState<Record<string, MoodEntry>>({})
  const [theme, setThemeState] = useState<ThemeMode>('system')
  const today = todayKey()

  useEffect(() => {
    let alive = true
    db.loadAll()
      .then(({ habits, entries, moods, theme }) => {
        if (!alive) return
        const map = new Map<string, Set<string>>()
        for (const e of entries) {
          let dates = map.get(e.habitId)
          if (!dates) {
            dates = new Set()
            map.set(e.habitId, dates)
          }
          dates.add(e.date)
        }
        setHabits(habits)
        setCompletions(map)
        setMoods(Object.fromEntries(moods.map((m) => [m.date, m])))
        setThemeState(theme)
        setReady(true)
      })
      .catch((error) => {
        // auch bei einem defekten IndexedDB zeichnen, statt hängenzubleiben
        console.error('loadAll fehlgeschlagen', error)
        if (alive) setReady(true)
      })
    return () => {
      alive = false
    }
  }, [])

  // Dark Mode: Klasse am <html>, Spiegel in localStorage (für den Pre-Paint im index.html).
  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)')
    const apply = () => {
      const dark = theme === 'dark' || (theme === 'system' && mq.matches)
      document.documentElement.classList.toggle('dark', dark)
    }
    apply()
    try {
      localStorage.setItem('rhythm-theme', theme)
    } catch {
      /* noop */
    }
    mq.addEventListener('change', apply)
    return () => mq.removeEventListener('change', apply)
  }, [theme])

  const streaksOf = useCallback(
    (habitId: string) => computeStreaks(completions.get(habitId) ?? new Set<string>(), today),
    [completions, today],
  )

  const isDone = useCallback(
    (habitId: string, date: string = today) => completions.get(habitId)?.has(date) ?? false,
    [completions, today],
  )

  const doneCountToday = useMemo(
    () => habits.filter((h) => completions.get(h.id)?.has(today)).length,
    [habits, completions, today],
  )

  const completionCount = useMemo(
    () => [...completions.values()].reduce((sum, dates) => sum + dates.size, 0),
    [completions],
  )

  const moodDayCount = useMemo(
    () => Object.values(moods).filter((m) => m.value >= 1).length,
    [moods],
  )

  const addHabit = useCallback(async (input: HabitInput) => {
    const habit: Habit = { id: crypto.randomUUID(), createdAt: Date.now(), ...input }
    setHabits((prev) => [...prev, habit])
    await db.putHabit(habit)
  }, [])

  const updateHabit = useCallback(async (id: string, input: HabitInput) => {
    let updated: Habit | undefined
    setHabits((prev) =>
      prev.map((h) => {
        if (h.id !== id) return h
        updated = { ...h, ...input }
        return updated
      }),
    )
    if (updated) await db.putHabit(updated)
  }, [])

  const deleteHabit = useCallback(async (id: string) => {
    setHabits((prev) => prev.filter((h) => h.id !== id))
    setCompletions((prev) => {
      const next = new Map(prev)
      next.delete(id)
      return next
    })
    await db.removeHabit(id)
  }, [])

  const toggleToday = useCallback(
    async (habitId: string) => {
      const dates = completions.get(habitId) ?? new Set<string>()
      const wasDone = dates.has(today)
      const next = new Set(dates)
      if (wasDone) next.delete(today)
      else next.add(today)
      setCompletions((prev) => {
        const map = new Map(prev)
        map.set(habitId, next)
        return map
      })
      await db.setCompletion(habitId, today, !wasDone)
    },
    [completions, today],
  )

  const saveMood = useCallback(
    async (value: number) => {
      const entry: MoodEntry = {
        date: today,
        value,
        note: moods[today]?.note ?? '',
        updatedAt: Date.now(),
      }
      setMoods((prev) => ({ ...prev, [today]: entry }))
      await db.putMood(entry)
    },
    [today, moods],
  )

  const saveMoodNote = useCallback(
    async (note: string) => {
      const existing = moods[today]
      if (!existing && note.trim() === '') return
      const entry: MoodEntry = {
        date: today,
        value: existing?.value ?? 0,
        note,
        updatedAt: Date.now(),
      }
      setMoods((prev) => ({ ...prev, [today]: entry }))
      await db.putMood(entry)
    },
    [today, moods],
  )

  const setTheme = useCallback((next: ThemeMode) => {
    setThemeState(next)
    void db.putTheme(next)
  }, [])

  return {
    ready,
    habits,
    moods,
    theme,
    today,
    doneCountToday,
    completionCount,
    moodDayCount,
    streaksOf,
    isDone,
    addHabit,
    updateHabit,
    deleteHabit,
    toggleToday,
    saveMood,
    saveMoodNote,
    setTheme,
  }
}