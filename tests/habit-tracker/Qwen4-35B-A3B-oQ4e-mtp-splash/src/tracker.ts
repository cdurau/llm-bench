import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import {
  loadCheckins,
  loadHabits,
  loadMoods,
  persistCheckin,
  persistHabit,
  persistMood,
  removeHabit,
} from './db'
import { uid } from './util'
import type { Checkin, Habit, HabitColorId, Mood, MoodLevel } from './types'

export interface HabitInput {
  name: string
  emoji: string
  color: HabitColorId
}

export interface Tracker {
  ready: boolean
  habits: Habit[]
  /** Je Habit eine Menge erledigter Datumsschlüssel */
  doneDatesByHabit: Record<string, Set<string>>
  moodByDate: Record<string, Mood>
  toggleCheckin: (habitId: string, date: string) => void
  addHabit: (input: HabitInput) => void
  updateHabit: (habit: Habit) => void
  deleteHabit: (id: string) => void
  saveMood: (date: string, level: MoodLevel, note?: string) => void
}

/**
Zentrale Datenhaltung: lädt alles aus IndexedDB und hält den State
reaktiv, damit Änderungen ohne Neuladen sofort sichtbar sind.
*/
export function useTracker(): Tracker {
  const [ready, setReady] = useState(false)
  const [habits, setHabits] = useState<Habit[]>([])
  const [checkins, setCheckins] = useState<Checkin[]>([])
  const [moods, setMoods] = useState<Mood[]>([])

  const habitsRef = useRef<Habit[]>([])
  const checkinsRef = useRef<Checkin[]>([])

  useEffect(() => {
    habitsRef.current = habits
  }, [habits])

  useEffect(() => {
    checkinsRef.current = checkins
  }, [checkins])

  useEffect(() => {
    let active = true
    Promise.all([loadHabits(), loadCheckins(), loadMoods()])
      .then(([loadedHabits, loadedCheckins, loadedMoods]) => {
        if (!active) return
        setHabits(loadedHabits)
        setCheckins(loadedCheckins)
        setMoods(loadedMoods)
        setReady(true)
      })
      .catch((error: unknown) => {
        console.error('Daten konnten nicht geladen werden:', error)
        if (active) setReady(true)
      })
    return () => {
      active = false
    }
  }, [])

  const doneDatesByHabit = useMemo(() => {
    const map: Record<string, Set<string>> = {}
    for (const checkin of checkins) {
      let set = map[checkin.habitId]
      if (!set) {
        set = new Set()
        map[checkin.habitId] = set
      }
      set.add(checkin.date)
    }
    return map
  }, [checkins])

  const moodByDate = useMemo(() => {
    const map: Record<string, Mood> = {}
    for (const mood of moods) {
      map[mood.date] = mood
    }
    return map
  }, [moods])

  const toggleCheckin = useCallback((habitId: string, date: string) => {
    const id = `${habitId}|${date}`
    const exists = checkinsRef.current.some((checkin) => checkin.id === id)
    setCheckins((prev) =>
      exists
        ? prev.filter((checkin) => checkin.id !== id)
        : [...prev, { id, habitId, date }],
    )
    persistCheckin({ id, habitId, date }, !exists).catch((error: unknown) => {
      console.error('Check-in konnte nicht gespeichert werden:', error)
    })
  }, [])

  const addHabit = useCallback((input: HabitInput) => {
    const habit: Habit = {
      id: uid(),
      name: input.name,
      emoji: input.emoji,
      color: input.color,
      createdAt: Date.now(),
    }
    setHabits((prev) => [...prev, habit])
    persistHabit(habit).catch((error: unknown) => {
      console.error('Habit konnte nicht gespeichert werden:', error)
      setHabits((prev) => prev.filter((item) => item.id !== habit.id))
    })
  }, [])

  const updateHabit = useCallback((habit: Habit) => {
    const previous = habitsRef.current
    setHabits((prev) => prev.map((item) => (item.id === habit.id ? habit : item)))
    persistHabit(habit).catch((error: unknown) => {
      console.error('Habit konnte nicht aktualisiert werden:', error)
      setHabits(previous)
    })
  }, [])

  const deleteHabit = useCallback((id: string) => {
    const previousHabits = habitsRef.current
    const previousCheckins = checkinsRef.current
    setHabits((prev) => prev.filter((habit) => habit.id !== id))
    setCheckins((prev) => prev.filter((checkin) => checkin.habitId !== id))
    removeHabit(id).catch((error: unknown) => {
      console.error('Habit konnte nicht gelöscht werden:', error)
      setHabits(previousHabits)
      setCheckins(previousCheckins)
    })
  }, [])

  const saveMood = useCallback((date: string, level: MoodLevel, note?: string) => {
    const trimmedNote = note?.trim()
    const mood: Mood = trimmedNote
      ? { date, level, note: trimmedNote }
      : { date, level }
    setMoods((prev) => [...prev.filter((item) => item.date !== date), mood])
    persistMood(mood).catch((error: unknown) => {
      console.error('Stimmung konnte nicht gespeichert werden:', error)
    })
  }, [])

  return {
    ready,
    habits,
    doneDatesByHabit,
    moodByDate,
    toggleCheckin,
    addHabit,
    updateHabit,
    deleteHabit,
    saveMood,
  }
}
