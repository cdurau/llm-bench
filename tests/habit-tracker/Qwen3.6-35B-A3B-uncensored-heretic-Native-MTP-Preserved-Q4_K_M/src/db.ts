import { openDB } from 'idb'
import type { Habit, HabitLog, MoodLog } from './types'

const DB_NAME = 'rhythm-db'
const DB_VERSION = 1

export async function getDB() {
  return openDB(DB_NAME, DB_VERSION, {
    upgrade(db) {
      if (!db.objectStoreNames.contains('habits')) {
        db.createObjectStore('habits', { keyPath: 'id' })
      }
      if (!db.objectStoreNames.contains('habitLogs')) {
        const logStore = db.createObjectStore('habitLogs', { keyPath: 'id' })
        logStore.createIndex('habitId', 'habitId')
        logStore.createIndex('date', 'date')
      }
      if (!db.objectStoreNames.contains('moodLogs')) {
        const moodStore = db.createObjectStore('moodLogs', { keyPath: 'id' })
        moodStore.createIndex('date', 'date')
      }
    },
  })
}

// Habit operations
export async function getHabits(): Promise<Habit[]> {
  const db = await getDB()
  return db.getAll('habits')
}

export async function saveHabit(habit: Habit): Promise<void> {
  const db = await getDB()
  await db.put('habits', habit)
}

export async function deleteHabit(id: string): Promise<void> {
  const db = await getDB()
  await db.delete('habits', id)
  const logs = await db.getAllFromIndex('habitLogs', 'habitId', id)
  for (const log of logs) {
    await db.delete('habitLogs', log.id)
  }
}

// Habit log operations
export async function getHabitLog(habitId: string, date: string): Promise<HabitLog | undefined> {
  const db = await getDB()
  return db.get('habitLogs', `${habitId}-${date}`)
}

export async function saveHabitLog(log: HabitLog): Promise<void> {
  const db = await getDB()
  await db.put('habitLogs', log)
}

export async function getLogsForDate(date: string): Promise<HabitLog[]> {
  const db = await getDB()
  return db.getAllFromIndex('habitLogs', 'date', date)
}

export async function getLogsForDateRange(start: string, end: string): Promise<HabitLog[]> {
  const db = await getDB()
  const allLogs = await db.getAll('habitLogs')
  return allLogs.filter((log) => log.date >= start && log.date <= end)
}

// Mood log operations
export async function getMoodLog(date: string): Promise<MoodLog | undefined> {
  const db = await getDB()
  return db.get('moodLogs', date)
}

export async function saveMoodLog(log: MoodLog): Promise<void> {
  const db = await getDB()
  await db.put('moodLogs', log)
}

export async function getMoodLogsForDateRange(start: string, end: string): Promise<MoodLog[]> {
  const db = await getDB()
  const allLogs = await db.getAll('moodLogs')
  return allLogs.filter((log) => log.date >= start && log.date <= end)
}

// Utility
export function formatDate(date: Date): string {
  return date.toISOString().split('T')[0]
}

export function getToday(): string {
  return formatDate(new Date())
}

export function getLast7Days(): string[] {
  const days: string[] = []
  for (let i = 6; i >= 0; i--) {
    const d = new Date()
    d.setDate(d.getDate() - i)
    days.push(formatDate(d))
  }
  return days
}

export function getStreak(habitId: string, logs: HabitLog[]): number {
  let streak = 0
  const today = new Date()
  for (let i = 0; i < 365; i++) {
    const d = new Date(today)
    d.setDate(d.getDate() - i)
    const dateStr = formatDate(d)
    const log = logs.find((l) => l.habitId === habitId && l.date === dateStr)
    if (log?.completed) {
      streak++
    } else {
      break
    }
  }
  return streak
}

export function getMaxStreak(habitId: string, logs: HabitLog[]): number {
  const habitLogs = logs.filter((l) => l.habitId === habitId).sort((a, b) => a.date.localeCompare(b.date))
  if (habitLogs.length === 0) return 0

  let maxStreak = 0
  let currentStreak = 0
  let prevDate: Date | null = null

  for (const log of habitLogs) {
    const logDate = new Date(log.date + 'T00:00:00')
    if (prevDate) {
      const diffDays = Math.round((logDate.getTime() - prevDate.getTime()) / (1000 * 60 * 60 * 24))
      if (diffDays === 1) {
        currentStreak++
      } else {
        currentStreak = 1
      }
    } else {
      currentStreak = 1
    }
    maxStreak = Math.max(maxStreak, currentStreak)
    prevDate = logDate
  }
  return maxStreak
}
