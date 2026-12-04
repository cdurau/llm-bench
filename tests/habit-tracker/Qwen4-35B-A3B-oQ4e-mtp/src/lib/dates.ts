/** Lokale Datums-Helfer (kein UTC, damit „Heute“ wirklich heute ist). */

export function toDateKey(d: Date): string {
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

export function todayKey(): string {
  return toDateKey(new Date())
}

export function addDays(key: string, delta: number): string {
  const [y, m, d] = key.split('-').map(Number)
  const date = new Date(y, m - 1, d)
  date.setDate(date.getDate() + delta)
  return toDateKey(date)
}

export function lastNDays(n: number, endKey = todayKey()): string[] {
  const out: string[] = []
  for (let i = n - 1; i >= 0; i--) out.push(addDays(endKey, -i))
  return out
}

const WEEKDAYS_SHORT = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa']
const WEEKDAYS_LONG = [
  'Sonntag',
  'Montag',
  'Dienstag',
  'Mittwoch',
  'Donnerstag',
  'Freitag',
  'Samstag',
]
const MONTHS = [
  'Januar',
  'Februar',
  'März',
  'April',
  'Mai',
  'Juni',
  'Juli',
  'August',
  'September',
  'Oktober',
  'November',
  'Dezember',
]

function parseKey(key: string): Date {
  const [y, m, d] = key.split('-').map(Number)
  return new Date(y, m - 1, d)
}

export function weekdayShort(key: string): string {
  return WEEKDAYS_SHORT[parseKey(key).getDay()]
}

export function weekdayLong(key: string): string {
  return WEEKDAYS_LONG[parseKey(key).getDay()]
}

/** z. B. „Freitag, 4. Dezember“ */
export function longDate(key: string): string {
  const d = parseKey(key)
  return `${WEEKDAYS_LONG[d.getDay()]}, ${d.getDate()}. ${MONTHS[d.getMonth()]}`
}

/** Kurformat für Achsen, z. B. „4.12.“ */
export function shortDate(key: string): string {
  const d = parseKey(key)
  return `${d.getDate()}.${d.getMonth() + 1}.`
}
