export function dateKey(d: Date): string {
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

export function todayKey(): string {
  return dateKey(new Date())
}

export function parseKey(key: string): Date {
  const [y, m, d] = key.split('-').map(Number)
  return new Date(y, m - 1, d)
}

export function addDays(d: Date, n: number): Date {
  const c = new Date(d)
  c.setDate(c.getDate() + n)
  return c
}

/** Keys der letzten n Tage, ältester zuerst (inklusive heute). */
export function lastNDays(n: number): string[] {
  const keys: string[] = []
  const now = new Date()
  for (let i = n - 1; i >= 0; i--) keys.push(dateKey(addDays(now, -i)))
  return keys
}

const longDate = new Intl.DateTimeFormat('de-DE', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
})

export function formatLongDate(key: string): string {
  return longDate.format(parseKey(key))
}

const weekdayShort = new Intl.DateTimeFormat('de-DE', { weekday: 'short' })

export function weekdayLabel(key: string): string {
  return weekdayShort.format(parseKey(key)).replace('.', '')
}

export function weekdayLong(key: string): string {
  return new Intl.DateTimeFormat('de-DE', { weekday: 'long' }).format(parseKey(key))
}
