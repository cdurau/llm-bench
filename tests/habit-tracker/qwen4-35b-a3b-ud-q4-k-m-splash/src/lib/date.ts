// Datums-Helfer: alles auf lokale Zeit, Schlüssel im Format YYYY-MM-DD.
export function dateKey(d: Date): string {
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

export function todayKey(): string {
  return dateKey(new Date())
}

export function fromKey(key: string): Date {
  const [y, m, d] = key.split('-').map(Number)
  return new Date(y, m - 1, d)
}

export function addDays(d: Date, days: number): Date {
  const copy = new Date(d)
  copy.setDate(copy.getDate() + days)
  return copy
}

// Die letzten n Tage inklusive heute, aufsteigend sortiert.
export function lastNDays(n: number): Date[] {
  const today = new Date()
  return Array.from({ length: n }, (_, i) => addDays(today, i - (n - 1)))
}

const weekdayShort = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa']

export function weekdayLabel(d: Date): string {
  return weekdayShort[d.getDay()]
}

const germanDate = new Intl.DateTimeFormat('de-DE', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
})

export function formatToday(d: Date): string {
  const s = germanDate.format(d)
  return s.charAt(0).toUpperCase() + s.slice(1)
}