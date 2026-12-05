export type HabitColorId = 'green' | 'blue' | 'red' | 'amber' | 'violet' | 'teal'

export interface Habit {
  id: string
  name: string
  emoji: string
  color: HabitColorId
  createdAt: number
}

export interface Checkin {
  /** `${habitId}|${date}` */
  id: string
  habitId: string
  /** Lokales Datum als `YYYY-MM-DD` */
  date: string
}

export type MoodLevel = 1 | 2 | 3 | 4 | 5

export interface Mood {
  /** Lokales Datum als `YYYY-MM-DD` */
  date: string
  level: MoodLevel
  note?: string
}

export type ThemePreference = 'system' | 'light' | 'dark'
