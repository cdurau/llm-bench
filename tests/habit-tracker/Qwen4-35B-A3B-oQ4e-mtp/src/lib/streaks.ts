import { addDays } from './dates'

export interface Streaks {
  current: number
  longest: number
}

/**
 * Serien aus einer Menge von Datums-Schlüsseln (YYYY-MM-DD).
 * `current` zählt aufeinanderfolgende Tage bis heute; ist heute noch nicht
 * erledigt, zählt die Serie bis gestern weiter.
 */
export function computeStreaks(dates: Set<string>, today: string): Streaks {
  // längste Serie: zusammenhängende Laufängen in der Historie
  const sorted = [...dates].sort()
  let longest = 0
  let run = 0
  let prev = ''
  for (const key of sorted) {
    run = prev !== '' && addDays(prev, 1) === key ? run + 1 : 1
    if (run > longest) longest = run
    prev = key
  }

  // aktuelle Serie: ab heute (oder gestern, wenn heute offen ist) zurückzählen
  let cursor = dates.has(today) ? today : addDays(today, -1)
  let current = 0
  while (dates.has(cursor)) {
    current++
    cursor = addDays(cursor, -1)
  }

  return { current, longest: Math.max(longest, current) }
}
