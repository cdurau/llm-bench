export interface HabitColor {
  id: string
  label: string
  hex: string
  soft: string
  softDark: string
}

export const HABIT_COLORS: HabitColor[] = [
  { id: 'gruen', label: 'Grün', hex: '#3e7a55', soft: '#edf3ec', softDark: '#24382b' },
  { id: 'blau', label: 'Blau', hex: '#3d6a96', soft: '#e1f0fb', softDark: '#20344a' },
  { id: 'violett', label: 'Violett', hex: '#7a5aa0', soft: '#efe9f7', softDark: '#352a48' },
  { id: 'terracotta', label: 'Terrakotta', hex: '#a85b3f', soft: '#fbeae2', softDark: '#46302a' },
  { id: 'ocker', label: 'Ocker', hex: '#956400', soft: '#fbf3db', softDark: '#413521' },
  { id: 'pflaume', label: 'Pflaume', hex: '#a04f6e', soft: '#f9e8ef', softDark: '#43272f' },
]

export function colorById(id: string): HabitColor {
  return HABIT_COLORS.find((c) => c.id === id) ?? HABIT_COLORS[0]
}

export interface MoodOption {
  value: 1 | 2 | 3 | 4 | 5
  emoji: string
  label: string
}

export const MOOD_OPTIONS: MoodOption[] = [
  { value: 1, emoji: '😞', label: 'Schwer' },
  { value: 2, emoji: '🙁', label: 'Niedrig' },
  { value: 3, emoji: '😐', label: 'Neutral' },
  { value: 4, emoji: '🙂', label: 'Gut' },
  { value: 5, emoji: '😄', label: 'Strahlend' },
]

export const EMOJI_OPTIONS = [
  '💧',
  '🏃',
  '📖',
  '🧘',
  '🪥',
  '🍎',
  '💪',
  '✍️',
  '🎸',
  '🌿',
  '🧠',
  '🎯',
]