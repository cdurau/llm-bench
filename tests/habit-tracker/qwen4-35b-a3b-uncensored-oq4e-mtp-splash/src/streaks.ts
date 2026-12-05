import { addDays, todayKey } from './dates'

/** Aktuelle Serie: aufeinanderfolgende erledigte Tage endend heute (oder gestern, wenn heute noch offen). */
export function currentStreak(doneDates: ReadonlySet<string>): number {
  let cursor = todayKey()
  if (!doneDates.has(cursor)) {
    cursor = addDays(cursor, -1)
    if (!doneDates.has(cursor)) return 0
  }
  let n = 0
  while (doneDates.has(cursor)) {
    n++
    cursor = addDays(cursor, -1)
  }
  return n
}

/** Längste Serie aus allen erledigten Daten. */
export function bestStreak(doneDates: ReadonlySet<string>): number {
  const sorted = [...doneDates].sort()
  let best = 0
  let run = 0
  let prev: string | null = null
  for (const d of sorted) {
    run = prev !== null && addDays(prev, 1) === d ? run + 1 : 1
    if (run > best) best = run
    prev = d
  }
  return best
}