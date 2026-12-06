import { openDB, type DBSchema, type IDBPDatabase } from 'idb'

export interface Habit {
  id: string
  name: string
  emoji: string
  /** Schlüssel aus der Farbpalette (siehe lib/colors.ts). */
  color: string
  createdAt: number
}

export interface Entry {
  habitId: string
  date: string
}

export interface MoodEntry {
  date: string
  /** 1–5 */
  level: number
  note: string
  updatedAt: number
}

interface RhythmDB extends DBSchema {
  habits: { key: string; value: Habit }
  entries: { key: string; value: Entry }
  moods: { key: string; value: MoodEntry }
}

let dbPromise: Promise<IDBPDatabase<RhythmDB>> | null = null

function db(): Promise<IDBPDatabase<RhythmDB>> {
  if (!dbPromise) {
    dbPromise = openDB<RhythmDB>('rhythm', 1, {
      upgrade(database) {
        database.createObjectStore('habits', { keyPath: 'id' })
        database.createObjectStore('entries')
        database.createObjectStore('moods', { keyPath: 'date' })
      },
    })
  }
  return dbPromise
}

function entryKey(habitId: string, date: string): string {
  return `${habitId}|${date}`
}

export async function getHabits(): Promise<Habit[]> {
  const all = await (await db()).getAll('habits')
  return all.sort((a, b) => a.createdAt - b.createdAt)
}

export async function addHabit(name: string, emoji: string, color: string): Promise<Habit> {
  const habit: Habit = {
    id: crypto.randomUUID(),
    name: name.trim(),
    emoji,
    color,
    createdAt: Date.now(),
  }
  await (await db()).put('habits', habit)
  return habit
}

export async function updateHabit(habit: Habit): Promise<void> {
  await (await db()).put('habits', { ...habit, name: habit.name.trim() })
}

export async function deleteHabit(id: string): Promise<void> {
  const database = await db()
  await database.delete('habits', id)
  const all = await database.getAll('entries')
  await Promise.all(
    all.filter((e) => e.habitId === id).map((e) => database.delete('entries', entryKey(e.habitId, e.date))),
  )
}

export async function getEntries(): Promise<Entry[]> {
  return (await db()).getAll('entries')
}

export async function setEntry(habitId: string, date: string, done: boolean): Promise<void> {
  const database = await db()
  const key = entryKey(habitId, date)
  if (done) await database.put('entries', { habitId, date }, key)
  else await database.delete('entries', key)
}

export async function getMoods(): Promise<MoodEntry[]> {
  return (await db()).getAll('moods')
}

export async function setMood(entry: MoodEntry): Promise<void> {
  await (await db()).put('moods', entry)
}
