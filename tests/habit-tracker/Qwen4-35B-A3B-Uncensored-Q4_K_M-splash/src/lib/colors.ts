export interface HabitColor {
  key: string
  /** Hintergrund der Emoji-Kachel (helle Pastellfarbe). */
  bg: string
  /** Textfarbe auf Pastell-Hintergrund (WCAG AA). */
  fg: string
  /** Füllung des Abhak-Kreises. */
  fill: string
}

export const HABIT_COLORS: HabitColor[] = [
  { key: 'gruen', bg: '#edf3ec', fg: '#346538', fill: '#3e7a4c' },
  { key: 'blau', bg: '#e1f3fe', fg: '#1f6c9f', fill: '#2e7fb8' },
  { key: 'ton', bg: '#fdebec', fg: '#9f2f2d', fill: '#b04845' },
  { key: 'gelb', bg: '#fbf3db', fg: '#956400', fill: '#a87b1f' },
  { key: 'violett', bg: '#edebfa', fg: '#57469e', fill: '#6552b4' },
  { key: 'teal', bg: '#e0f2f1', fg: '#2a6b63', fill: '#35837a' },
  { key: 'rose', bg: '#fbe9f0', fg: '#9c3d6b', fill: '#b04e7e' },
  { key: 'schiefer', bg: '#eceef1', fg: '#3e4c59', fill: '#55636f' },
]

export function habitColor(key: string): HabitColor {
  return HABIT_COLORS.find((c) => c.key === key) ?? HABIT_COLORS[0]
}
