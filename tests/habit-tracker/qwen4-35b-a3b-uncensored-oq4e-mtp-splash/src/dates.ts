const pad = (n: number) => String(n).padStart(2, '0')

export function dateKey(d: Date): string {
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
}

export function todayKey(): string {
  return dateKey(new Date())
}

export function parseKey(key: string): Date {
  const [y, m, d] = key.split('-').map(Number)
  return new Date(y, m - 1, d)
}

export function addDays(key: string, n: number): string {
  const d = parseKey(key)
  d.setDate(d.getDate() + n)
  return dateKey(d)
}

export function lastNDays(n: number): string[] {
  const out: string[] = []
  for (let i = n - 1; i >= 0; i--) out.push(addDays(todayKey(), -i))
  return out
}

const weekdayShort = new Intl.DateTimeFormat('de-DE', { weekday: 'short' })
const dayMonth = new Intl.DateTimeFormat('de-DE', { day: 'numeric', month: 'short' })
const longDate = new Intl.DateTimeFormat('de-DE', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
})

export function formatWeekday(key: string): string {
  return weekdayShort.format(parseKey(key)).replace('.', '')
}

export function formatDayMonth(key: string): string {
  return dayMonth.format(parseKey(key))
}

export function formatLongToday(): string {
  const s = longDate.format(new Date())
  return s.charAt(0).toUpperCase() + s.slice(1)
}

export function pluralDays(n: number): string {
  return n === 1 ? '1 Tag' : `${n} Tage`
}