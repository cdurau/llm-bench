export interface Habit {
  id: string
  name: string
  emoji: string
  color: HabitColor
  createdAt: string
  order: number
}

export interface Mood {
  date: string // YYYY-MM-DD
  value: 1 | 2 | 3 | 4 | 5
  note?: string
}

export type HabitColor = 'sage' | 'blue' | 'rose' | 'amber' | 'violet' | 'teal'

export const HABIT_COLORS: Record<
  HabitColor,
  { label: string; bg: string; bgDark: string; fg: string; fgDark: string; dot: string }
> = {
  sage: { label: 'Salbei', bg: '#EDF3EC', bgDark: '#243427', fg: '#346538', fgDark: '#9CC5A5', dot: '#5B8C61' },
  blue: { label: 'Himmel', bg: '#E1F3FE', bgDark: '#1D3140', fg: '#1F6C9F', fgDark: '#8FC3E8', dot: '#4A90C2' },
  rose: { label: 'Ziegel', bg: '#FDEBEC', bgDark: '#3A2426', fg: '#9F2F2D', fgDark: '#E8A09E', dot: '#C25E5C' },
  amber: { label: 'Honig', bg: '#FBF3DB', bgDark: '#38301C', fg: '#956400', fgDark: '#E3C46E', dot: '#C99B2E' },
  violet: { label: 'Lavendel', bg: '#EEE9FB', bgDark: '#2C2640', fg: '#5B4A9E', fgDark: '#B4A7E8', dot: '#7F6CC4' },
  teal: { label: 'Meer', bg: '#E2F2F1', bgDark: '#1E3433', fg: '#2F6B6A', fgDark: '#8FC9C7', dot: '#4E8F8D' },
}

export const MOOD_EMOJI: Record<Mood['value'], string> = {
  1: '😞',
  2: '😕',
  3: '😐',
  4: '🙂',
  5: '😄',
}

export const MOOD_LABEL: Record<Mood['value'], string> = {
  1: 'Sehr schwer',
  2: 'Schwer',
  3: 'Neutral',
  4: 'Gut',
  5: 'Sehr gut',
}

export const EMOJI_CHOICES = [
  '💧', '🏃', '📚', '🧘', '🛌', '🪥', '🏋️', '🚶',
  '✍️', '🎸', '🌱', '🧴', '🍎', '🚭', '💊', '🙏',
  '🎯', '🧠', '☀️', '🌙', '💪', '🎨', '📵', '🥗',
]