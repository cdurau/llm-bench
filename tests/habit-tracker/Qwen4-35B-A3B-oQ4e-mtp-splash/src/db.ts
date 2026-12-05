import { openDB, type DBSchema, type IDBPDatabase } from 'idb'
import type { Checkin, Habit, Mood, ThemePreference } from './types'

interface RhythmDB extends DBSchema {
  habits: {
    key: string
    value: Habit
  }
  checkins: {
    key: string
    value: Checkin
  }
  moods: {
    key: string
    value: Mood
  }
  settings: {
    key: string
    value: { key: string; value: string }
  }
}

let dbPromise: Promise<IDBPDatabase<RhythmDB>> | null = null

function getDB(): Promise<IDBPDatabase<RhythmDB>> {
  if (!dbPromise) {
    dbPromise = openDB<RhythmDB>('rhythm', 1, {
      upgrade(db) {
        db.createObjectStore('habits', { keyPath: 'id' })
        db.createObjectStore('checkins', { keyPath: 'id' })
        db.createObjectStore('moods', { keyPath: 'date' })
        db.createObjectStore('settings', { keyPath: 'key' })
      },
    })
  }
  return dbPromise
}

export async function loadHabits(): Promise<Habit[]> {
  const db = await getDB()
  const habits = await db.getAll('habits')
  return habits.sort((a, b) => a.createdAt - b.createdAt)
}

export async function persistHabit(habit: Habit): Promise<void> {
  const db = await getDB()
  await db.put('habits', habit)
}

export async function removeHabit(id: string): Promise<void> {
  const db = await getDB()
  const tx = db.transaction(['habits', 'checkins'], 'readwrite')
  await tx.objectStore('habits').delete(id)
  let cursor = await tx.objectStore('checkins').openCursor()
  while (cursor) {
    if (cursor.value.habitId === id) {
      await cursor.delete()
    }
    cursor = await cursor.continue()
  }
  await tx.done
}

export async function loadCheckins(): Promise<Checkin[]> {
  const db = await getDB()
  return db.getAll('checkins')
}

export async function persistCheckin(checkin: Checkin, done: boolean): Promise<void> {
  const db = await getDB()
  if (done) {
    await db.put('checkins', checkin)
  } else {
    await db.delete('checkins', checkin.id)
  }
}

export async function loadMoods(): Promise<Mood[]> {
  const db = await getDB()
  return db.getAll('moods')
}

export async function persistMood(mood: Mood): Promise<void> {
  const db = await getDB()
  await db.put('moods', mood)
}

export async function loadTheme(): Promise<ThemePreference | null> {
  const db = await getDB()
  const row = await db.get('settings', 'theme')
  if (!row) return null
  const value = row.value
  if (value === 'system' || value === 'light' || value === 'dark') {
    return value
  }
  return null
}

export async function persistTheme(preference: ThemePreference): Promise<void> {
  const db = await getDB()
  await db.put('settings', { key: 'theme', value: preference })
}
