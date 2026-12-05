// Lokale Datenschicht über IndexedDB (idb). Kein Backend, alles bleibt auf dem Gerät.
import { openDB, type DBSchema, type IDBPDatabase } from 'idb'
import type { Habit, Mood } from './types'

interface RhythmDB extends DBSchema {
  habits: {
    key: string
    value: Habit
    indexes: { 'by-order': number }
  }
  completions: {
    key: string // `${habitId}|${date}`
    value: { key: string; habitId: string; date: string }
    indexes: { 'by-habit': string; 'by-date': string }
  }
  moods: {
    key: string // date
    value: Mood
  }
}

let dbPromise: Promise<IDBPDatabase<RhythmDB>> | null = null

function db() {
  if (!dbPromise) {
    dbPromise = openDB<RhythmDB>('rhythm-app', 1, {
      upgrade(db) {
        const habits = db.createObjectStore('habits', { keyPath: 'id' })
        habits.createIndex('by-order', 'order')
        const completions = db.createObjectStore('completions', { keyPath: 'key' })
        completions.createIndex('by-habit', 'habitId')
        completions.createIndex('by-date', 'date')
        db.createObjectStore('moods', { keyPath: 'date' })
      },
    })
  }
  return dbPromise
}

export function completionKey(habitId: string, date: string) {
  return `${habitId}|${date}`
}

export async function listHabits(): Promise<Habit[]> {
  const d = await db()
  return d.getAllFromIndex('habits', 'by-order')
}

export async function putHabit(habit: Habit): Promise<void> {
  const d = await db()
  await d.put('habits', habit)
}

export async function deleteHabit(id: string): Promise<void> {
  const d = await db()
  const tx = d.transaction(['habits', 'completions'], 'readwrite')
  await tx.objectStore('habits').delete(id)
  const idx = tx.objectStore('completions').index('by-habit')
  let cursor = await idx.openCursor(id)
  while (cursor) {
    await cursor.delete()
    cursor = await cursor.continue()
  }
  await tx.done
}

export async function listCompletions(): Promise<Array<{ habitId: string; date: string }>> {
  const d = await db()
  return d.getAll('completions')
}

export async function setCompletion(habitId: string, date: string, done: boolean): Promise<void> {
  const d = await db()
  const key = completionKey(habitId, date)
  if (done) await d.put('completions', { key, habitId, date })
  else await d.delete('completions', key)
}

export async function getMood(date: string): Promise<Mood | undefined> {
  const d = await db()
  return d.get('moods', date)
}

export async function listMoods(): Promise<Mood[]> {
  const d = await db()
  return d.getAll('moods')
}

export async function putMood(mood: Mood): Promise<void> {
  const d = await db()
  await d.put('moods', mood)
}

export async function deleteMood(date: string): Promise<void> {
  const d = await db()
  await d.delete('moods', date)
}