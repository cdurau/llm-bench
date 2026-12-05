export interface Habit {
  id: string
  name: string
  emoji: string
  colorId: string
  createdAt: string // YYYY-MM-DD
}

export interface MoodEntry {
  value: number // 1–5
  note?: string
}

export type ThemeMode = 'system' | 'light' | 'dark'

export type Tab = 'today' | 'week' | 'settings'