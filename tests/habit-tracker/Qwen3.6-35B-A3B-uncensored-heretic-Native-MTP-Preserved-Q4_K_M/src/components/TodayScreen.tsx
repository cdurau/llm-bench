import { useState, useEffect } from 'react'
import { getToday, getHabits, saveHabitLog, saveMoodLog, getMoodLog, getLast7Days, getStreak } from '../db'
import type { Habit, HabitLog, MoodLog } from '../types'
import { HabitItem } from './HabitItem'
import { TodayMood } from './TodayMood'
import { AddHabitForm } from './AddHabitForm'

export function TodayScreen() {
  const [habits, setHabits] = useState<Habit[]>([])
  const [allLogs, setAllLogs] = useState<HabitLog[]>([])
  const [loading, setLoading] = useState(true)

  const [mood, setMood] = useState<number | null>(null)
  const [moodNote, setMoodNote] = useState('')
  const [hasMoodSaved, setHasMoodSaved] = useState(false)

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    const today = getToday()
    const [savedHabits, fullLogs] = await Promise.all([
      getHabits(),
      getDBLogs(),
    ])
    setHabits(savedHabits)
    setAllLogs(fullLogs)

    const moodLog = await getMoodLog(today)
    if (moodLog) {
      setMood(moodLog.mood)
      setMoodNote(moodLog.note || '')
      setHasMoodSaved(true)
    }
    setLoading(false)
  }

  const getDBLogs = async () => {
    const dbModule = await import('../db')
    const db = await dbModule.getDB()
    return db.getAll('habitLogs')
  }

  const toggleHabit = async (habitId: string) => {
    const today = getToday()
    const existing = allLogs.find((l) => l.habitId === habitId && l.date === today)
    const newCompleted = !existing?.completed
    const updated = existing ? { ...existing, completed: newCompleted } : { id: `${habitId}-${today}`, habitId, date: today, completed: newCompleted }
    setAllLogs((logs) => {
      const filtered = logs.filter((l) => !(l.habitId === habitId && l.date === today))
      return [...filtered, updated]
    })
    await saveHabitLog(updated)
  }

  const deleteHabit = async (id: string) => {
    setHabits((h) => h.filter((hb) => hb.id !== id))
    setAllLogs((l) => l.filter((log) => log.habitId !== id))
    const dbModule = await import('../db')
    await dbModule.deleteHabit(id)
  }

  const editHabit = async (id: string, newName: string) => {
    setHabits((h) => h.map((hb) => (hb.id === id ? { ...hb, name: newName } : hb)))
    const updated = habits.find((hb) => hb.id === id)
    if (updated) {
      const dbModule = await import('../db')
      await dbModule.saveHabit({ ...updated, name: newName })
    }
  }

  const addHabit = async (name: string, emoji: string, color: string) => {
    const newHabit: Habit = {
      id: `habit-${Date.now()}`,
      name,
      emoji,
      color,
      createdAt: Date.now(),
    }
    setHabits((h) => [...h, newHabit])
    const dbModule = await import('../db')
    await dbModule.saveHabit(newHabit)
  }

  const saveMood = async () => {
    if (!mood) return
    const today = getToday()
    const log: MoodLog = {
      id: today,
      date: today,
      mood: mood as 1 | 2 | 3 | 4 | 5,
      note: moodNote,
    } as MoodLog
    await saveMoodLog(log)
    setHasMoodSaved(true)
  }

  // Streak uses all logs (full history), display uses week range
  const weekStart = getLast7Days()[0]
  const weekLogs = allLogs.filter((l) => l.date >= weekStart)
  const completedCount = weekLogs.filter((l) => l.completed).length
  const totalHabits = habits.length

  if (loading) {
    return (
      <div style={{ padding: 40, textAlign: 'center', color: 'var(--text-tertiary, #a8a29e)' }}>
        Laden...
      </div>
    )
  }

  return (
    <div style={{ padding: '0 16px', paddingBottom: 100 }}>
      {/* Header */}
      <div style={{ padding: '20px 0 16px' }}>
        <div
          style={{
            fontSize: 32,
            fontWeight: 700,
            color: 'var(--text-primary, #1c1917)',
            letterSpacing: '-0.02em',
            marginBottom: 4,
          }}
        >
          Heute
        </div>
        <div style={{ fontSize: 14, color: 'var(--text-secondary, #78716c)' }}>
          {new Date().toLocaleDateString('de-DE', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
        </div>
      </div>

      {/* Progress */}
      {totalHabits > 0 && (
        <div
          style={{
            background: 'linear-gradient(135deg, #1a1a2e 0%, #2d2d4a 100%)',
            borderRadius: 14,
            padding: '18px 20px',
            marginBottom: 20,
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <span style={{ color: '#ffffff', fontSize: 15, fontWeight: 500 }}>
              {completedCount} von {totalHabits} erledigt
            </span>
            <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 13 }}>
              {totalHabits > 0 ? Math.round((completedCount / totalHabits) * 100) : 0}%
            </span>
          </div>
          <div style={{ height: 6, background: 'var(--color-progress-bg, rgba(0,0,0,0.06))', borderRadius: 3, overflow: 'hidden' }}>
            <div
              style={{
                height: '100%',
                width: `${totalHabits > 0 ? (completedCount / totalHabits) * 100 : 0}%`,
                background: '#22c55e',
                borderRadius: 3,
                transition: 'width 0.3s ease',
              }}
            />
          </div>
        </div>
      )}

      {/* Mood */}
      <TodayMood
        selectedMood={mood}
        onSelect={setMood}
        note={moodNote}
        onNoteChange={setMoodNote}
        onSave={saveMood}
        hasSaved={hasMoodSaved}
      />

      {/* Habits */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {habits.map((habit) => {
          const streak = getStreak(habit.id, allLogs)
          const log = allLogs.find((l) => l.habitId === habit.id && l.date === getToday())
          const completed = log?.completed ?? false
          return (
            <HabitItem
              key={habit.id}
              habit={habit}
              completed={completed}
              streak={streak}
              onToggle={() => toggleHabit(habit.id)}
              onDelete={() => deleteHabit(habit.id)}
              onEdit={(name: string) => editHabit(habit.id, name)}
            />
          )
        })}
        {habits.length === 0 && (
          <div
            style={{
              textAlign: 'center',
              padding: 40,
              color: 'var(--text-tertiary, #a8a29e)',
              fontSize: 15,
              lineHeight: 1.6,
            }}
          >
            <div style={{ fontSize: 48, marginBottom: 12, opacity: 0.5 }}>
              {'\u{1F331}'}
            </div>
            Noch keine Gewohnheiten vorhanden.<br />
            Erstelle deine erste oben.
          </div>
        )}
      </div>

      {/* Add button */}
      <div style={{ marginTop: 16 }}>
        <AddHabitForm onAdd={addHabit} />
      </div>
    </div>
  )
}
