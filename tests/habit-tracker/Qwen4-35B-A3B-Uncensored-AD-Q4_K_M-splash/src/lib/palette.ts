export interface HabitColor {
  key: string
  name: string
  /** Satter Ton für Hellmodus (Kreisfläche, Kontur). */
  base: string
  /** Hellerer Ton für Dunkelmodus. */
  dark: string
  /** Sehr helle Fläche für erledigte Habits (Hellmodus). */
  tint: string
  /** Sehr dunkle Fläche für erledigte Habits (Dunkelmodus). */
  tintDark: string
}

export const HABIT_COLORS: HabitColor[] = [
  { key: 'ziegel', name: 'Ziegel', base: '#a8512e', dark: '#d68b60', tint: '#f5e7de', tintDark: '#33231a' },
  { key: 'salbei', name: 'Salbei', base: '#5c7351', dark: '#9db58c', tint: '#e9eee3', tintDark: '#262e21' },
  { key: 'meer', name: 'Meer', base: '#46688e', dark: '#8ca9c9', tint: '#e3eaf2', tintDark: '#212b36' },
  { key: 'bernstein', name: 'Bernstein', base: '#9c6b10', dark: '#d2a24c', tint: '#f5ebd7', tintDark: '#332915' },
  { key: 'pflaume', name: 'Pflaume', base: '#7a5699', dark: '#b294ce', tint: '#ece4f3', tintDark: '#2c2336' },
  { key: 'lagune', name: 'Lagune', base: '#2e6e7e', dark: '#7fb4c1', tint: '#e0edef', tintDark: '#1f2d31' },
  { key: 'granate', name: 'Granate', base: '#a34a63', dark: '#d48ba0', tint: '#f3e3e8', tintDark: '#33222a' },
  { key: 'graphit', name: 'Graphit', base: '#57534b', dark: '#a8a296', tint: '#ebe9e4', tintDark: '#2a2825' },
]

export function habitColor(key: string): HabitColor {
  return HABIT_COLORS.find((c) => c.key === key) ?? HABIT_COLORS[0]
}

export const HABIT_EMOJIS = [
  '💧', '🏃', '📖', '🧘', '🛏️', '🪥',
  '🌿', '✍️', '🎸', '🎨', '🏋️', '🚶',
  '🧠', '💊', '🍎', '🌅', '🌙', '📵',
  '🧹', '🎧', '☕', '🪴', '📚', '🤸',
]

export interface MoodOption {
  value: number
  emoji: string
  label: string
}

export const MOODS: MoodOption[] = [
  { value: 1, emoji: '😖', label: 'Sehr schwer' },
  { value: 2, emoji: '🙁', label: 'Schwer' },
  { value: 3, emoji: '😐', label: 'Neutral' },
  { value: 4, emoji: '🙂', label: 'Gut' },
  { value: 5, emoji: '😄', label: 'Sehr gut' },
]

export function moodLabel(value: number): string {
  return MOODS.find((m) => m.value === value)?.label ?? ''
}