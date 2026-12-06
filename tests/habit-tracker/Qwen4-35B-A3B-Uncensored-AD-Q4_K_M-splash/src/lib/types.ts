export interface Habit {
  id: string
  name: string
  emoji: string
  color: string
  createdAt: number
}

export interface MoodEntry {
  /** Lokaler Tag als `YYYY-MM-DD`. */
  date: string
  /** 1–5; 0 bedeutet „nur Notiz, noch keine Stimmung gewählt“. */
  value: number
  note: string
  updatedAt: number
}

export type ThemeMode = 'system' | 'light' | 'dark'

export interface HabitStreaks {
  current: number
  longest: number
}

export interface HabitInput {
  name: string
  emoji: string
  color: string
}