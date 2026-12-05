export interface Habit {
  id: string
  name: string
  emoji: string
  color: string
  createdAt: string
}

export interface Checkin {
  habitId: string
  date: string
}

export interface Mood {
  date: string
  value: 1 | 2 | 3 | 4 | 5
  note?: string
}

export type ThemeMode = 'system' | 'light' | 'dark'