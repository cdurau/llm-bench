import { addDays, daysBetween } from './dates'

export interface Streaks {
  current: number
  best: number
}

/**
 * Serien aus einer Menge von Datumsschlüsseln (YYYY-MM-DD).
 *
 * `current`: längliche Serie, die heute oder gestern endet — ist heute noch
 * nicht abgehakt, zählt die Serie bis gestern weiter, damit sie nicht
 * sofort auf 0 springt.
 * `best`: längste Serie in der gesamten Historie.
 */
export function computeStreaks(dates: Iterable<string>, today: string): Streaks {
  const set = new Set(dates)
  let best = 0

  const sorted = [...set].sort()
  let run = 0
  let prev: string | null = null
  for (const key of sorted) {
    if (prev !== null && daysBetween(prev, key) === 1) {
      run++
    } else {
      run = 1
    }
    prev = key
    if (run > best) best = run
  }

  let current = 0
  let cursor = set.has(today) ? today : addDays(today, -1)
  while (set.has(cursor)) {
    current++
    cursor = addDays(cursor, -1)
  }

  return { current, best }
}