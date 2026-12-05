import { openDB, type DBSchema, type IDBPDatabase } from 'idb'
import type { Checkin, Habit, Mood, ThemeMode } from './types'

interface RhythmDB extends DBSchema {
  habits: { key: string; value: Habit }
  checkins: { key: string; value: Checkin }
  moods: { key: string; value: Mood }
  settings: { key: string; value: { key: string; theme?: ThemeMode } }
}

let dbPromise: Promise<IDBPDatabase<RhythmDB>> | null = null

function getDB(): Promise<IDBPDatabase<RhythmDB>> {
  if (!dbPromise) {
    dbPromise = openDB<RhythmDB>('rhythm', 2, {
      upgrade(db, oldVersion) {
        if (oldVersion >= 2) return
        // stores aus älteren Schemata verwerfen und neu anlegen
        for (const name of ['habits', 'checkins', 'moods', 'settings'] as const) {
          if (db.objectStoreNames.contains(name)) db.deleteObjectStore(name)
        }
        db.createObjectStore('habits', { keyPath: 'id' })
        db.createObjectStore('checkins')
        db.createObjectStore('moods', { keyPath: 'date' })
        db.createObjectStore('settings', { keyPath: 'key' })
      },
    })
  }
  return dbPromise
}

export async function getAllHabits(): Promise<Habit[]> {
  const db = await getDB()
  const habits = await db.getAll('habits')
  return habits.sort((a, b) => a.createdAt.localeCompare(b.createdAt))
}

export async function putHabit(habit: Habit): Promise<void> {
  const db = await getDB()
  await db.put('habits', habit)
}

export async function deleteHabit(id: string): Promise<void> {
  const db = await getDB()
  const tx = db.transaction(['habits', 'checkins'], 'readwrite')
  await tx.objectStore('habits').delete(id)
  const checkins = await tx.objectStore('checkins').getAll()
  for (const c of checkins) {
    if (c.habitId === id) await tx.objectStore('checkins').delete(cKey(c))
  }
  await tx.done
}

export async function getAllCheckins(): Promise<Checkin[]> {
  const db = await getDB()
  return db.getAll('checkins')
}

function cKey(c: Checkin): string {
  return `${c.habitId}|${c.date}`
}

export async function putCheckin(c: Checkin): Promise<void> {
  const db = await getDB()
  await db.put('checkins', c, cKey(c))
}

export async function deleteCheckin(c: Checkin): Promise<void> {
  const db = await getDB()
  await db.delete('checkins', cKey(c))
}

export async function getAllMoods(): Promise<Mood[]> {
  const db = await getDB()
  return db.getAll('moods')
}

export async function putMood(mood: Mood): Promise<void> {
  const db = await getDB()
  await db.put('moods', mood)
}

export async function getTheme(): Promise<ThemeMode> {
  const db = await getDB()
  const entry = await db.get('settings', 'theme')
  return entry?.theme ?? 'system'
}

export async function setTheme(theme: ThemeMode): Promise<void> {
  const db = await getDB()
  await db.put('settings', { key: 'theme', theme })
}