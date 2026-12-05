export interface HabitColor {
  id: string
  label: string
  /** Satter Grundton: Punkte, Häkchen-Fläche, Linien. AA auf Weiß. */
  dot: string
  /** Sehr helle Tönung für Avatar-Flächen (Light Mode). */
  soft: string
}

export const HABIT_COLORS: HabitColor[] = [
  { id: 'green', label: 'Grün', dot: '#2f7a4f', soft: '#e7f1ea' },
  { id: 'blue', label: 'Blau', dot: '#2f6b9f', soft: '#e3edf6' },
  { id: 'rose', label: 'Rosé', dot: '#a83e58', soft: '#f6e5ea' },
  { id: 'amber', label: 'Bernstein', dot: '#8f6a14', soft: '#f5edd8' },
  { id: 'violet', label: 'Violett', dot: '#6b4fa0', soft: '#ebe5f5' },
  { id: 'teal', label: 'Petrol', dot: '#1f7a72', soft: '#e0f0ee' },
]

export function colorById(id: string): HabitColor {
  return HABIT_COLORS.find((c) => c.id === id) ?? HABIT_COLORS[0]
}

export const HABIT_EMOJIS = [
  '💧', '🏃', '📖', '🧘', '💪', '🛏️',
  '🍎', '🪥', '🌿', '✍️', '🎸', '🧠',
  '🚭', '💊', '📵', '🌅', '🧹', '💰',
  '🎯', '🐕', '🎨', '☕', '🤝', '🚶',
]

export interface MoodOption {
  value: number
  emoji: string
  label: string
}

export const MOODS: MoodOption[] = [
  { value: 1, emoji: '😖', label: 'Schlecht' },
  { value: 2, emoji: '🙁', label: 'Flau' },
  { value: 3, emoji: '😐', label: 'Neutral' },
  { value: 4, emoji: '🙂', label: 'Gut' },
  { value: 5, emoji: '😄', label: 'Sehr gut' },
]

export function moodByValue(value: number): MoodOption {
  return MOODS.find((m) => m.value === value) ?? MOODS[2]
}