import { openDB, type DBSchema, type IDBPDatabase } from 'idb'
import type { Habit, MoodEntry, ThemeMode } from '../types'

interface RhythmDB extends DBSchema {
  habits: {
    key: string
    value: Habit
  }
  checkins: {
    key: string // `${habitId}|${date}`
    value: { habitId: string; date: string }
  }
  moods: {
    key: string // Datumsschlüssel
    value: MoodEntry
  }
  settings: {
    key: string
    value: { theme: ThemeMode }
  }
}

let dbPromise: Promise<IDBPDatabase<RhythmDB>> | null = null

function getDB(): Promise<IDBPDatabase<RhythmDB>> {
  if (!dbPromise) {
    dbPromise = openDB<RhythmDB>('rhythm', 1, {
      upgrade(db) {
        db.createObjectStore('habits', { keyPath: 'id' })
        db.createObjectStore('checkins')
        db.createObjectStore('moods')
        db.createObjectStore('settings')
      },
    })
  }
  return dbPromise
}

export async function loadHabits(): Promise<Habit[]> {
  const db = await getDB()
  const all = await db.getAll('habits')
  return all.sort((a, b) => a.createdAt.localeCompare(b.createdAt))
}

export async function putHabit(habit: Habit): Promise<void> {
  const db = await getDB()
  await db.put('habits', habit)
}

/** Löscht das Habit und alle seine Abhaken. */
export async function deleteHabit(id: string): Promise<void> {
  const db = await getDB()
  const tx = db.transaction(['habits', 'checkins'], 'readwrite')
  await tx.objectStore('habits').delete(id)
  const checkins = tx.objectStore('checkins')
  const range = IDBKeyRange.bound(`${id}|`, `${id}|￿`)
  let cursor = await checkins.openCursor(range)
  while (cursor) {
    await cursor.delete()
    cursor = await cursor.continue()
  }
  await tx.done
}

export async function loadCheckins(): Promise<string[]> {
  const db = await getDB()
  return db.getAllKeys('checkins') as Promise<string[]>
}

export async function putCheckin(key: string, habitId: string, date: string): Promise<void> {
  const db = await getDB()
  await db.put('checkins', { habitId, date }, key)
}

export async function deleteCheckin(key: string): Promise<void> {
  const db = await getDB()
  await db.delete('checkins', key)
}

export async function loadMoods(): Promise<Record<string, MoodEntry>> {
  const db = await getDB()
  const entries = (await db.getAll('moods')) as MoodEntry[]
  const keys = (await db.getAllKeys('moods')) as string[]
  const out: Record<string, MoodEntry> = {}
  keys.forEach((k, i) => {
    out[k] = entries[i]
  })
  return out
}

export async function putMood(date: string, entry: MoodEntry): Promise<void> {
  const db = await getDB()
  await db.put('moods', entry, date)
}

export async function loadTheme(): Promise<ThemeMode> {
  const db = await getDB()
  const s = await db.get('settings', 'appearance')
  return s?.theme ?? 'system'
}

export async function putTheme(theme: ThemeMode): Promise<void> {
  const db = await getDB()
  await db.put('settings', { theme }, 'appearance')
}