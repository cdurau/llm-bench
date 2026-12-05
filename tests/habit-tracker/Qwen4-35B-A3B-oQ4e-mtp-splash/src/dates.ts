export function dateKey(date: Date): string {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export function todayKey(): string {
  return dateKey(new Date())
}

export function parseDateKey(key: string): Date {
  const [year, month, day] = key.split('-').map(Number)
  return new Date(year, month - 1, day)
}

export function addDays(date: Date, delta: number): Date {
  const copy = new Date(date)
  copy.setDate(copy.getDate() + delta)
  return copy
}

/** Die letzten n Tage, ältester zuerst, als lokale Datums-Schlüssel. */
export function lastNDays(n: number): string[] {
  const today = new Date()
  const keys: string[] = []
  for (let i = n - 1; i >= 0; i--) {
    keys.push(dateKey(addDays(today, -i)))
  }
  return keys
}
