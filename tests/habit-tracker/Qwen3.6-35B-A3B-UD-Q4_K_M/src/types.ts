export interface Habit {
  id: string
  name: string
  color: string
  emoji: string
  completedDates: string[]
  order: number
}

export interface MoodEntry {
  date: string
  value: number
  note: string
}

export const MOOD_LABELS = ['Sehr schlecht', 'Schlecht', 'Neutral', 'Gut', 'Sehr gut'] as const
export const MOOD_EMOJIS = ['\u{1F625}', '\u{1F641}', '\u{1F610}', '\u{1F60A}', '\u{1F970}'] as const
export const MOOD_COLORS = ['#B45309', '#D97706', '#6B7280', '#059669', '#0D9488'] as const

export const HABIT_COLORS = [
  '#7C3AED', '#2563EB', '#0891B2', '#059669',
  '#CA8A04', '#DC2626', '#E11D48', '#9333EA',
] as const

export type HabitColor = (typeof HABIT_COLORS)[number]

export const HABIT_EMOJIS = [
  '\u{1F3CA}', '\u{1F3D7}\u200D\u2640\uFE0F', '\u{26A1}', '\u{1F4DA}',
  '\u{1F3AF}', '\u{1F4AA}', '\u{1F33E}', '\u{2615}',
  '\u{1F6B6}', '\u{1F9BF}', '\u{1F3C3}', '\u{1F989}',
] as const

export type HabitEmoji = (typeof HABIT_EMOJIS)[number]

export function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8)
}

export function formatDate(date: Date): string {
  return date.toISOString().split('T')[0]
}

export function formatDisplayDate(date: Date): string {
  const today = new Date()
  const yesterday = new Date()
  yesterday.setDate(today.getDate() - 1)

  if (formatDate(date) === formatDate(today)) return 'Heute'
  if (formatDate(date) === formatDate(yesterday)) return 'Gestern'

  return date.toLocaleDateString('de-DE', { weekday: 'long', day: 'numeric', month: 'long' })
}

export function getWeekDates(): Date[] {
  const today = new Date()
  const dayOfWeek = today.getDay()
  const mondayOffset = dayOfWeek === 0 ? -6 : 1 - dayOfWeek
  const monday = new Date(today)
  monday.setDate(today.getDate() + mondayOffset)
  monday.setHours(0, 0, 0, 0)

  const dates: Date[] = []
  for (let i = 0; i < 7; i++) {
    const d = new Date(monday)
    d.setDate(monday.getDate() + i)
    dates.push(d)
  }
  return dates
}

export function getDayOfWeekShort(date: Date): string {
  return date.toLocaleDateString('de-DE', { weekday: 'short' }).replace('.', '')
}
