export interface Habit {
  id: string
  name: string
  color: string
  emoji: string
  createdAt: number
}

export interface HabitLog {
  habitId: string
  date: string // YYYY-MM-DD
  completed: boolean
}

export interface MoodLog {
  date: string // YYYY-MM-DD
  mood: 1 | 2 | 3 | 4 | 5
  note: string
}

export type Tab = 'today' | 'week' | 'settings'
