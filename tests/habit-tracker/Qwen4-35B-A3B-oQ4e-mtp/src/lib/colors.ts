/** Gedämpfte Habit-Farben (warm-monochrom, WCAG-AA-Kontrast für Text). */

export interface HabitColor {
  id: string
  label: string
  /** Helle Vollflächen (Punkt/Chip-Hintergrund) */
  dot: string
  /** Tailwind-Klassen für Icon-Fläche + Text, hell und dunkel */
  chip: string
}

export const HABIT_COLORS: HabitColor[] = [
  {
    id: 'sage',
    label: 'Salbei',
    dot: '#5b8a5e',
    chip: 'bg-[#edf3ec] text-[#346538] dark:bg-[#26312a] dark:text-[#a4c6a5]',
  },
  {
    id: 'ocean',
    label: 'Ozean',
    dot: '#4a88b0',
    chip: 'bg-[#e1f3fe] text-[#1f6c9f] dark:bg-[#22303a] dark:text-[#9cc4de]',
  },
  {
    id: 'clay',
    label: 'Ton',
    dot: '#b05c55',
    chip: 'bg-[#fdebec] text-[#9f2f2d] dark:bg-[#3a2726] dark:text-[#e0a49f]',
  },
  {
    id: 'sand',
    label: 'Sand',
    dot: '#a98544',
    chip: 'bg-[#fbf3db] text-[#956400] dark:bg-[#37301f] dark:text-[#d9bc7a]',
  },
  {
    id: 'mauve',
    label: 'Beere',
    dot: '#8a6a97',
    chip: 'bg-[#f1e9f4] text-[#6d4a7c] dark:bg-[#322a38] dark:text-[#c5aed2]',
  },
  {
    id: 'stone',
    label: 'Schiefer',
    dot: '#6e736f',
    chip: 'bg-[#ececeb] text-[#4a4e4b] dark:bg-[#2b2d2c] dark:text-[#b9bdb9]',
  },
]

export function colorById(id: string): HabitColor {
  return HABIT_COLORS.find((c) => c.id === id) ?? HABIT_COLORS[0]
}

/** Emoji-Auswahl für Habits (funktionale Anforderung der Aufgabe). */
export const HABIT_EMOJIS = [
  '💧',
  '🏃',
  '📚',
  '🧘',
  '🛏️',
  '🪥',
  '🌿',
  '✍️',
  '🎸',
  '💪',
  '🚶',
  '🙏',
]

/** Stimmung 1–5 mit Emoji und deutschem Label. */
export const MOODS: { value: number; emoji: string; label: string }[] = [
  { value: 1, emoji: '😞', label: 'Sehr schlecht' },
  { value: 2, emoji: '😕', label: 'Schlecht' },
  { value: 3, emoji: '😐', label: 'Neutral' },
  { value: 4, emoji: '🙂', label: 'Gut' },
  { value: 5, emoji: '😄', label: 'Sehr gut' },
]

export function moodByValue(value: number) {
  return MOODS.find((m) => m.value === value) ?? MOODS[2]
}
