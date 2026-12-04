import type { Habit } from './types'

export function calcStreak(completedDates: string[]): number {
  if (!completedDates.length) return 0

  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const todayStr = today.toISOString().split('T')[0]

  const yesterday = new Date(today)
  yesterday.setDate(yesterday.getDate() - 1)
  const yesterdayStr = yesterday.toISOString().split('T')[0]

  // Check if completed today or yesterday, otherwise streak is 0
  if (!completedDates.includes(todayStr) && !completedDates.includes(yesterdayStr)) return 0

  // Sort dates descending
  const sorted = [...new Set(completedDates)].sort((a, b) => b.localeCompare(a))

  let streak = 0
  let expected = new Date(todayStr.includes(todayStr) ? today : yesterday)

  for (const dateStr of sorted) {
    const d = new Date(dateStr)
    d.setHours(0, 0, 0, 0)
    const diffDays = Math.round((expected.getTime() - d.getTime()) / (1000 * 60 * 60 * 24))

    if (diffDays === 0) {
      streak++
      expected.setDate(expected.getDate() - 1)
    } else if (diffDays > 0 && diffDays <= 1) {
      // Could be the same day or yesterday — already counted
      continue
    } else {
      break
    }
  }

  return streak
}
