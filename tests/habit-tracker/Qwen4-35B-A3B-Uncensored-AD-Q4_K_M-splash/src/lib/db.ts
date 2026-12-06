import { openDB, type DBSchema, type IDBPDatabase } from 'idb'
import type { Habit, MoodEntry, ThemeMode } from './types'

interface RhythmDB extends DBSchema {
  habits: {
    key: string
    value: Habit
  }
  entries: {
    key: [string, string] // [habitId, date]
    value: { habitId: string; date: string; doneAt: number }
  }
  moods: {
    key: string // date
    value: MoodEntry
  }
  settings: {
    key: string
    value: { id: string; theme: ThemeMode }
  }
}

let dbPromise: Promise<IDBPDatabase<RhythmDB>> | null = null

type StoreName = 'habits' | 'entries' | 'moods' | 'settings'

const EXPECTED_STORES: Array<[StoreName, string | string[]]> = [
  ['habits', 'id'],
  ['entries', ['habitId', 'date']],
  ['moods', 'date'],
  ['settings', 'id'],
]

function openFresh(): Promise<IDBPDatabase<RhythmDB>> {
  return openDB<RhythmDB>('rhythm', 1, {
    upgrade(db) {
      if (!db.objectStoreNames.contains('habits')) db.createObjectStore('habits', { keyPath: 'id' })
      if (!db.objectStoreNames.contains('entries')) {
        db.createObjectStore('entries', { keyPath: ['habitId', 'date'] })
      }
      if (!db.objectStoreNames.contains('moods')) db.createObjectStore('moods', { keyPath: 'date' })
      if (!db.objectStoreNames.contains('settings')) {
        db.createObjectStore('settings', { keyPath: 'id' })
      }
    },
  })
}

/** Prüft, ob alle Stores mit dem erwarteten Schema vorhanden sind. */
function schemaMatches(db: IDBPDatabase<RhythmDB>): boolean {
  for (const [name, keyPath] of EXPECTED_STORES) {
    if (!db.objectStoreNames.contains(name)) return false
    const raw = db.transaction(name).objectStore(name).keyPath
    // Einzel-keyPath kommt als String zurück, Compound-Key als Array — normalisieren.
    const actual: string[] = Array.isArray(raw) ? raw : raw === null ? [] : [raw]
    const expected = Array.isArray(keyPath) ? keyPath : [keyPath]
    if (JSON.stringify(actual) !== JSON.stringify(expected)) return false
  }
  return true
}

/**
 * Öffnet die Datenbank und heilt ein fremdes oder älteres Schema
 * (z. B. gleiche Origin von einer anderen App auf demselben Port):
 * fehlende/abweichende Stores → Datenbank löschen und neu anlegen.
 */
async function openValidated(): Promise<IDBPDatabase<RhythmDB>> {
  const db = await openFresh()
  if (schemaMatches(db)) return db
  db.close()
  await new Promise<void>((resolve) => {
    const req = indexedDB.deleteDatabase('rhythm')
    req.onsuccess = () => resolve()
    req.onblocked = () => resolve()
    req.onerror = () => resolve()
  })
  return openFresh()
}

function getDB(): Promise<IDBPDatabase<RhythmDB>> {
  dbPromise ??= openValidated()
  return dbPromise
}

export interface LoadedData {
  habits: Habit[]
  entries: RhythmDB['entries']['value'][]
  moods: MoodEntry[]
  theme: ThemeMode
}

export async function loadAll(): Promise<LoadedData> {
  const db = await getDB()
  const [habits, entries, moods, setting] = await Promise.all([
    db.getAll('habits'),
    db.getAll('entries'),
    db.getAll('moods'),
    db.get('settings', 'app'),
  ])
  habits.sort((a, b) => a.createdAt - b.createdAt)
  return { habits, entries, moods, theme: setting?.theme ?? 'system' }
}

export async function putHabit(habit: Habit): Promise<void> {
  const db = await getDB()
  await db.put('habits', habit)
}

export async function removeHabit(id: string): Promise<void> {
  const db = await getDB()
  const tx = db.transaction(['habits', 'entries'], 'readwrite')
  await tx.objectStore('habits').delete(id)
  const entries = await tx.objectStore('entries').getAll()
  await Promise.all(
    entries.filter((e) => e.habitId === id).map((e) => tx.objectStore('entries').delete([e.habitId, e.date])),
  )
  await tx.done
}

export async function setCompletion(habitId: string, date: string, done: boolean): Promise<void> {
  const db = await getDB()
  if (done) {
    await db.put('entries', { habitId, date, doneAt: Date.now() })
  } else {
    await db.delete('entries', [habitId, date])
  }
}

export async function putMood(mood: MoodEntry): Promise<void> {
  const db = await getDB()
  await db.put('moods', mood)
}

export async function putTheme(theme: ThemeMode): Promise<void> {
  const db = await getDB()
  await db.put('settings', { id: 'app', theme })
}