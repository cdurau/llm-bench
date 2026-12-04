import { useState, useEffect, useCallback } from 'react'
import type { Habit, MoodEntry } from './types'
import { getHabits, getAllMoods, saveHabit, deleteHabitId, saveMood } from './db'
import { generateId, getWeekDates } from './types'
import TodayScreen from './components/TodayScreen'
import WeekScreen from './components/WeekScreen'
import SettingsScreen from './components/SettingsScreen'
import './index.css'

type Tab = 'today' | 'week' | 'settings'

export default function App() {
  const [habits, setHabits] = useState<Habit[]>([])
  const [moods, setMoods] = useState<MoodEntry[]>([])
  const [activeTab, setActiveTab] = useState<Tab>('today')
  const [dark, setDark] = useState(() => {
    const stored = localStorage.getItem('rhythm-dark')
    if (stored === 'true' || stored === 'false') return stored === 'true'
    return window.matchMedia('(prefers-color-scheme: dark)').matches
  })

  // Apply dark mode class
  useEffect(() => {
    if (dark) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [dark])

  // Load data
  useEffect(() => {
    async function load() {
      const [habitsData, allMoods] = await Promise.all([
        getHabits(),
        getAllMoods(),
      ])
      setHabits(habitsData)
      setMoods(allMoods)
    }
    load()
  }, [])

  // Save dark mode preference
  useEffect(() => {
    localStorage.setItem('rhythm-dark', String(dark))
  }, [dark])

  // Handlers
  const addHabit = useCallback((name: string, color: string, emoji: string, order: number) => {
    const habit: Habit = {
      id: generateId(),
      name,
      color,
      emoji,
      completedDates: [],
      order,
    }
    setHabits(prev => [...prev, habit])
    saveHabit(habit)
  }, [])

  const updateHabit = useCallback((id: string, updates: Partial<Habit>) => {
    setHabits(prev => {
      const updated = prev.map(h => h.id === id ? { ...h, ...updates } : h)
      const found = updated.find(h => h.id === id)
      if (found) saveHabit(found)
      return updated
    })
  }, [])

  const deleteHabit = useCallback((id: string) => {
    setHabits(prev => prev.filter(h => h.id !== id))
    deleteHabitId(id)
  }, [])

  const toggleHabit = useCallback((id: string, date: string) => {
    setHabits(prev => {
      const updated = prev.map(h => {
        if (h.id !== id) return h
        const dates = h.completedDates.includes(date)
          ? h.completedDates.filter(d => d !== date)
          : [...h.completedDates, date]
        const updatedHabit = { ...h, completedDates: dates }
        saveHabit(updatedHabit)
        return updatedHabit
      })
      return updated
    })
  }, [])

  const saveMoodEntry = useCallback((entry: MoodEntry) => {
    setMoods(prev => {
      const filtered = prev.filter(m => m.date !== entry.date)
      return [...filtered, entry]
    })
    saveMood(entry)
  }, [])

  return (
    <div className="min-h-screen bg-surface text-text-primary transition-colors duration-300">
      <div className="mx-auto max-w-md min-h-screen flex flex-col">
        <header className="px-5 pt-6 pb-3">
          <h1 className="text-2xl font-bold tracking-tight">Rhythm</h1>
        </header>

        <main className="flex-1 overflow-y-auto scrollbar-hide">
          {activeTab === 'today' && (
            <TodayScreen
              habits={habits}
              today={new Date()}
              onToggle={toggleHabit}
              onSaveMood={saveMoodEntry}
              moods={moods}
            />
          )}
          {activeTab === 'week' && (
            <WeekScreen
              habits={habits}
              moods={moods}
            />
          )}
          {activeTab === 'settings' && (
            <SettingsScreen
              habits={habits}
              onAdd={addHabit}
              onUpdate={updateHabit}
              onDelete={deleteHabit}
              dark={dark}
              onToggleDark={setDark}
            />
          )}
        </main>

        <nav className="border-t border-border px-4 pb-6 pt-2">
          <div className="flex justify-around items-center">
            <button
              onClick={() => setActiveTab('today')}
              className={`flex flex-col items-center gap-1 px-4 py-1 transition-colors ${
                activeTab === 'today' ? 'text-accent' : 'text-text-muted'
              }`}
            >
              <TodayIcon active={activeTab === 'today'} />
              <span className="text-xs font-medium">Heute</span>
            </button>
            <button
              onClick={() => setActiveTab('week')}
              className={`flex flex-col items-center gap-1 px-4 py-1 transition-colors ${
                activeTab === 'week' ? 'text-accent' : 'text-text-muted'
              }`}
            >
              <WeekIcon active={activeTab === 'week'} />
              <span className="text-xs font-medium">Woche</span>
            </button>
            <button
              onClick={() => setActiveTab('settings')}
              className={`flex flex-col items-center gap-1 px-4 py-1 transition-colors ${
                activeTab === 'settings' ? 'text-accent' : 'text-text-muted'
              }`}
            >
              <SettingsIcon active={activeTab === 'settings'} />
              <span className="text-xs font-medium">Einstellungen</span>
            </button>
          </div>
        </nav>
      </div>
    </div>
  )
}

// Small inline icons
function TodayIcon({ active }: { active: boolean }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="10" x2="21" y2="10" />
      {active && <circle cx="12" cy="15" r="2" fill="currentColor" stroke="none" />}
    </svg>
  )
}

function WeekIcon({ active }: { active: boolean }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 6h16" />
      <path d="M8 6v12" />
      <path d="M12 6v12" />
      <path d="M16 6v12" />
      <path d="M4 10h2" />
      <path d="M8 10h2" />
      <path d="M12 10h2" />
      <path d="M16 10h2" />
      <path d="M4 14h2" />
      <path d="M8 14h2" />
      <path d="M12 14h2" />
      <path d="M16 14h2" />
      <path d="M4 18h2" />
      <path d="M8 18h2" />
      <path d="M12 18h2" />
      <path d="M16 18h2" />
    </svg>
  )
}

function SettingsIcon({ active }: { active: boolean }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="3" />
      <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
    </svg>
  )
}
