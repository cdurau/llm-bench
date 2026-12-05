import type { HabitColorId } from './types'

export interface HabitColor {
  id: HabitColorId
  label: string
  /** Basisfarbe für Punkt, Kontrollmarkierung und Chart */
  base: string
}

export const HABIT_COLORS: HabitColor[] = [
  { id: 'green', label: 'Grün', base: '#346538' },
  { id: 'blue', label: 'Blau', base: '#1F6C9F' },
  { id: 'red', label: 'Rot', base: '#9F2F2D' },
  { id: 'amber', label: 'Gelb', base: '#956400' },
  { id: 'violet', label: 'Violett', base: '#5B4A9E' },
  { id: 'teal', label: 'Türkis', base: '#276565' },
]

export function colorOf(id: HabitColorId): HabitColor {
  return HABIT_COLORS.find((color) => color.id === id) ?? HABIT_COLORS[0]
}
