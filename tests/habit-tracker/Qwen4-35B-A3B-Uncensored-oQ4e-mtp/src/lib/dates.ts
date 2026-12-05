const DAY_MS = 86_400_000

/** Lokaler Datumsschlüssel YYYY-MM-DD. */
export function dateKey(d: Date): string {
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

export function todayKey(): string {
  return dateKey(new Date())
}

export function keyToDate(key: string): Date {
  const [y, m, d] = key.split('-').map(Number)
  return new Date(y, m - 1, d)
}

export function addDays(key: string, n: number): string {
  const d = keyToDate(key)
  d.setDate(d.getDate() + n)
  return dateKey(d)
}

export function daysBetween(a: string, b: string): number {
  return Math.round((keyToDate(b).getTime() - keyToDate(a).getTime()) / DAY_MS)
}

/** Die letzten n Tage, ältester zuerst, heute zuletzt. */
export function lastNDays(n: number): string[] {
  const today = todayKey()
  const out: string[] = []
  for (let i = n - 1; i >= 0; i--) out.push(addDays(today, -i))
  return out
}

const WEEKDAYS = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa']

export function weekdayShort(key: string): string {
  return WEEKDAYS[keyToDate(key).getDay()]
}

const LONG_DATE = new Intl.DateTimeFormat('de-DE', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
})

/** z. B. „Freitag, 4. Dezember“ */
export function formatLongDate(key: string): string {
  const s = LONG_DATE.format(keyToDate(key))
  return s.charAt(0).toUpperCase() + s.slice(1)
}

export function pluralDays(n: number): string {
  return n === 1 ? 'Tag' : 'Tage'
}