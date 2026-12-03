import { createContext, useContext, useState, useCallback, type ReactNode } from 'react'
import type { Habit, MoodLog } from '../types'

interface DataState {
  habits: Habit[]
  moodLogs: MoodLog[]
  loading: boolean
  error: string | null
}

interface DataDispatch {
  setHabits: (habits: Habit[]) => void
  setMoodLogs: (logs: MoodLog[]) => void
  addHabit: (habit: Habit) => void
  updateHabit: (habit: Habit) => void
  removeHabit: (id: string) => void
  setMoodLog: (log: MoodLog) => void
  removeMoodLog: (date: string) => void
  setError: (error: string | null) => void
}

const DataContext = createContext<DataState>({
  habits: [],
  moodLogs: [],
  loading: true,
  error: null,
})

const DataDispatchContext = createContext<DataDispatch>({
  setHabits: () => {},
  setMoodLogs: () => {},
  addHabit: () => {},
  updateHabit: () => {},
  removeHabit: () => {},
  setMoodLog: () => {},
  removeMoodLog: () => {},
  setError: () => {},
})

export function DataProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<DataState>({
    habits: [],
    moodLogs: [],
    loading: true,
    error: null,
  })

  const setHabits = useCallback((habits: Habit[]) => {
    setState((s) => ({ ...s, habits, loading: false }))
  }, [])

  const setMoodLogs = useCallback((logs: MoodLog[]) => {
    setState((s) => ({ ...s, moodLogs: logs }))
  }, [])

  const addHabit = useCallback((habit: Habit) => {
    setState((s) => ({ ...s, habits: [...s.habits, habit] }))
  }, [])

  const updateHabit = useCallback((habit: Habit) => {
    setState((s) => ({
      ...s,
      habits: s.habits.map((h) => (h.id === habit.id ? habit : h)),
    }))
  }, [])

  const removeHabit = useCallback((id: string) => {
    setState((s) => ({ ...s, habits: s.habits.filter((h) => h.id !== id) }))
  }, [])

  const setMoodLog = useCallback((log: MoodLog) => {
    setState((s) => ({
      ...s,
      moodLogs: [...s.moodLogs.filter((l) => l.date !== log.date), log],
    }))
  }, [])

  const removeMoodLog = useCallback((date: string) => {
    setState((s) => ({
      ...s,
      moodLogs: s.moodLogs.filter((l) => l.date !== date),
    }))
  }, [])

  const setError = useCallback((error: string | null) => {
    setState((s) => ({ ...s, error }))
  }, [])

  return (
    <DataContext.Provider value={state}>
      <DataDispatchContext.Provider
        value={{
          setHabits,
          setMoodLogs,
          addHabit,
          updateHabit,
          removeHabit,
          setMoodLog,
          removeMoodLog,
          setError,
        }}
      >
        {children}
      </DataDispatchContext.Provider>
    </DataContext.Provider>
  )
}

export function useData() {
  return { ...useContext(DataContext), ...useContext(DataDispatchContext) }
}
