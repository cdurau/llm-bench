import type { Habit, MoodEntry } from './types'

const DB_NAME = 'rhythm-db'
const DB_VERSION = 1

function openDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION)
    request.onupgradeneeded = () => {
      const db = request.result
      if (!db.objectStoreNames.contains('habits')) {
        const store = db.createObjectStore('habits', { keyPath: 'id' })
        store.createIndex('order', 'order', { unique: false })
      }
      if (!db.objectStoreNames.contains('moods')) {
        db.createObjectStore('moods', { keyPath: 'date' })
      }
    }
    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error)
  })
}

export async function getHabits(): Promise<Habit[]> {
  const db = await openDB()
  return new Promise((resolve, reject) => {
    const tx = db.transaction('habits', 'readonly')
    const store = tx.objectStore('habits')
    const request = store.getAll()
    request.onsuccess = () => {
      const results = (request.result as Habit[]).sort((a, b) => a.order - b.order)
      resolve(results)
    }
    request.onerror = () => reject(request.error)
  })
}

export async function saveHabit(habit: Habit): Promise<void> {
  const db = await openDB()
  return new Promise((resolve, reject) => {
    const tx = db.transaction('habits', 'readwrite')
    tx.objectStore('habits').put(habit)
    tx.oncomplete = () => resolve()
    tx.onerror = () => reject(tx.error)
  })
}

export async function deleteHabitId(id: string): Promise<void> {
  const db = await openDB()
  return new Promise((resolve, reject) => {
    const tx = db.transaction('habits', 'readwrite')
    tx.objectStore('habits').delete(id)
    tx.oncomplete = () => resolve()
    tx.onerror = () => reject(tx.error)
  })
}

export async function saveMood(entry: MoodEntry): Promise<void> {
  const db = await openDB()
  return new Promise((resolve, reject) => {
    const tx = db.transaction('moods', 'readwrite')
    tx.objectStore('moods').put(entry)
    tx.oncomplete = () => resolve()
    tx.onerror = () => reject(tx.error)
  })
}

export async function getMood(date: string): Promise<MoodEntry | undefined> {
  const db = await openDB()
  return new Promise((resolve, reject) => {
    const tx = db.transaction('moods', 'readonly')
    const request = tx.objectStore('moods').get(date)
    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error)
  })
}

export async function getAllMoods(): Promise<MoodEntry[]> {
  const db = await openDB()
  return new Promise((resolve, reject) => {
    const tx = db.transaction('moods', 'readonly')
    const request = tx.objectStore('moods').getAll()
    request.onsuccess = () => {
      const results = (request.result as MoodEntry[]).sort((a, b) => b.date.localeCompare(a.date))
      resolve(results)
    }
    request.onerror = () => reject(request.error)
  })
}
