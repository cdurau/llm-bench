import { addDays, dateKey } from './date'

// Serien (Streaks) auf Basis der Erledigungsdaten eines Habits.
export interface Streaks {
  current: number
  longest: number
}

export function computeStreaks(datesDone: Set<string>, today: string): Streaks {
  // Aktuelle Serie: ab heute zurückzählen; heute darf offen sein, dann ab gestern.
  let current = 0
  let cursor = new Date(today)
  if (!datesDone.has(dateKey(cursor))) {
    cursor = addDays(cursor, -1)
  }
  while (datesDone.has(dateKey(cursor))) {
    current++
    cursor = addDays(cursor, -1)
  }

  // Längste Serie: alle bekannten Tage aufsteigend durchlaufen.
  const sorted = [...datesDone].sort()
  let longest = 0
  let run = 0
  let prev: string | null = null
  for (const key of sorted) {
    if (prev && dateKey(addDays(new Date(prev), 1)) === key) run++
    else run = 1
    longest = Math.max(longest, run)
    prev = key
  }

  return { current, longest: Math.max(longest, current) }
}