import { addDays, dateKey, parseDateKey } from './dates'

/**
 * Aktuelle Serie: aufeinanderfolgende erledigte Tage, die heute oder gestern
 * enden. Ist heute noch nicht erledigt, zählt die Serie bis gestern weiter.
 */
export function currentStreak(doneDates: Set<string>, today = new Date()): number {
  const todayStr = dateKey(today)
  const yesterdayStr = dateKey(addDays(today, -1))

  let cursor: Date
  if (doneDates.has(todayStr)) {
    cursor = today
  } else if (doneDates.has(yesterdayStr)) {
    cursor = addDays(today, -1)
  } else {
    return 0
  }

  let streak = 0
  while (doneDates.has(dateKey(cursor))) {
    streak++
    cursor = addDays(cursor, -1)
  }
  return streak
}

/** Längste Serie aufeinanderfolgender erledigter Tage. */
export function longestStreak(doneDates: Set<string>): number {
  const sorted = [...doneDates].sort()
  let best = 0
  let run = 0
  let previous: Date | null = null

  for (const key of sorted) {
    const date = parseDateKey(key)
    if (previous && dateKey(addDays(previous, 1)) === key) {
      run++
    } else {
      run = 1
    }
    if (run > best) best = run
    previous = date
  }
  return best
}
