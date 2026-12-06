/** Lokale Datumsschlüssel im Format `YYYY-MM-DD` (keine UTC-Verschiebung). */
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

export function addDays(key: string, n: number): string {
  const d = parseKey(key)
  d.setDate(d.getDate() + n)
  return dateKey(d)
}

/** Ganze Tage zwischen zwei Schlüsseln (b − a). */
export function dayDiff(a: string, b: string): number {
  return Math.round((parseKey(b).getTime() - parseKey(a).getTime()) / 86_400_000)
}

/** Die letzten n Tage aufsteigend (ältester zuerst), today inbegriffen. */
export function lastNDays(n: number, from: string = todayKey()): string[] {
  const keys: string[] = []
  for (let i = n - 1; i >= 0; i--) keys.push(addDays(from, -i))
  return keys
}

const longFmt = new Intl.DateTimeFormat('de-DE', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
})

/** „Sonntag, 6. Dezember“ */
export function formatLong(key: string): string {
  return longFmt.format(parseKey(key))
}

const shortFmt = new Intl.DateTimeFormat('de-DE', { weekday: 'short' })

/** „Mo“ (Punkt von „Mo.“ entfernt). */
export function formatWeekdayShort(key: string): string {
  return shortFmt.format(parseKey(key)).replace('.', '')
}