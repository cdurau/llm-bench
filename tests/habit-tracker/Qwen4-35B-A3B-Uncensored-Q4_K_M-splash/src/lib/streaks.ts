import { addDays, dateKey, parseKey } from './dates'

export interface Streaks {
  current: number
  longest: number
}

/**
 * Aktuelle Serie: zusammenhängende erledigte Tage bis heute
 * (wenn heute noch offen, ab gestern rückwärts).
 * Längste Serie: längste zusammenhängende Folge aller Erledigungs-Tage.
 */
export function computeStreaks(doneDates: Set<string>): Streaks {
  let longest = 0
  let run = 0
  let prev: Date | null = null

  for (const key of [...doneDates].sort()) {
    const d = parseKey(key)
    if (prev !== null && dateKey(d) === dateKey(addDays(prev, 1))) {
      run += 1
    } else {
      run = 1
    }
    if (run > longest) longest = run
    prev = d
  }

  let current = 0
  const cursor = new Date()
  if (!doneDates.has(dateKey(cursor))) cursor.setDate(cursor.getDate() - 1)
  while (doneDates.has(dateKey(cursor))) {
    current += 1
    cursor.setDate(cursor.getDate() - 1)
  }

  return { current, longest }
}
