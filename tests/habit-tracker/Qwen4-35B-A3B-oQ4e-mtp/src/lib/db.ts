import { openDB, type DBSchema, type IDBPDatabase } from 'idb'
import type { Checkin, Habit, MoodEntry } from '../types'

interface RhythmDB extends DBSchema {
  habits: { key: string; value: Habit }
  checkins: { key: string; value: Checkin }
  moods: { key: string; value: MoodEntry }
}

let dbPromise: Promise<IDBPDatabase<RhythmDB>> | null = null

function getDB(): Promise<IDBPDatabase<RhythmDB>> {
  if (!dbPromise) {
    dbPromise = openDB<RhythmDB>('rhythm', 1, {
      upgrade(db) {
        db.createObjectStore('habits', { keyPath: 'id' })
        db.createObjectStore('checkins')
        db.createObjectStore('moods')
      },
    })
  }
  return dbPromise
}

export function checkinKey(habitId: string, date: string): string {
  return `${habitId}|${date}`
}

export async function listHabits(): Promise<Habit[]> {
  const db = await getDB()
  const all = await db.getAll('habits')
  return all.sort((a, b) => a.createdAt - b.createdAt)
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
    if (c.habitId === id) await tx.objectStore('checkins').delete(checkinKey(c.habitId, c.date))
  }
  await tx.done
}

export async function listCheckins(): Promise<Checkin[]> {
  const db = await getDB()
  return db.getAll('checkins')
}

export async function setCheckin(habitId: string, date: string, done: boolean): Promise<void> {
  const db = await getDB()
  const key = checkinKey(habitId, date)
  if (done) {
    await db.put('checkins', { habitId, date }, key)
  } else {
    await db.delete('checkins', key)
  }
}

export async function listMoods(): Promise<[string, MoodEntry][]> {
  const db = await getDB()
  const keys = await db.getAllKeys('moods')
  const values = await db.getAll('moods')
  return keys.map((k, i) => [String(k), values[i]] as [string, MoodEntry])
}

export async function setMood(date: string, entry: MoodEntry): Promise<void> {
  const db = await getDB()
  await db.put('moods', entry, date)
}
