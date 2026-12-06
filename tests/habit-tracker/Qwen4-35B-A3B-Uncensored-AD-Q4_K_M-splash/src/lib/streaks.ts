import { addDays, dayDiff } from './dates'
import type { HabitStreaks } from './types'

/**
 * Aktuelle und längste Serie aus allen erledigten Tagen.
 * Eine laufende Serie darf heute noch offen sein: zählt auch,
 * wenn zuletzt gestern erledigt wurde.
 */
export function computeStreaks(dates: Set<string>, today: string): HabitStreaks {
  if (dates.size === 0) return { current: 0, longest: 0 }

  const sorted = [...dates].sort()
  let longest = 1
  let run = 1
  for (let i = 1; i < sorted.length; i++) {
    run = dayDiff(sorted[i - 1], sorted[i]) === 1 ? run + 1 : 1
    if (run > longest) longest = run
  }

  let current = 0
  let cursor = dates.has(today) ? today : dates.has(addDays(today, -1)) ? addDays(today, -1) : null
  while (cursor !== null && dates.has(cursor)) {
    current++
    cursor = addDays(cursor, -1)
  }

  return { current, longest: Math.max(longest, current) }
}