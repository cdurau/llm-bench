export interface Habit {
  id: string
  name: string
  emoji: string
  color: string
  createdAt: number
}

export interface MoodEntry {
  value: number // 1–5
  note?: string
}

export interface Checkin {
  habitId: string
  date: string // YYYY-MM-DD (lokal)
}

export type ThemeMode = 'system' | 'light' | 'dark'

export type Tab = 'today' | 'week' | 'settings'
