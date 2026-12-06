import { useCallback, useEffect, useMemo, useState } from 'react'
import {
  addHabit,
  deleteHabit,
  getEntries,
  getHabits,
  getMoods,
  setEntry,
  setMood,
  updateHabit,
  type Entry,
  type Habit,
  type MoodEntry,
} from './lib/db'
import { todayKey } from './lib/dates'
import { computeStreaks } from './lib/streaks'
import BottomNav, { type Tab } from './components/BottomNav'
import TodayScreen from './components/TodayScreen'
import WeekScreen from './components/WeekScreen'
import SettingsScreen from './components/SettingsScreen'
import HabitEditor from './components/HabitEditor'

export default function App() {
  const [tab, setTab] = useState<Tab>('today')
  const [habits, setHabits] = useState<Habit[] | null>(null)
  const [entries, setEntries] = useState<Entry[]>([])
  const [moods, setMoods] = useState<MoodEntry[]>([])
  const [editor, setEditor] = useState<{ habit: Habit | null } | null>(null)

  useEffect(() => {
    let active = true
    Promise.all([getHabits(), getEntries(), getMoods()]).then(([h, e, m]) => {
      if (!active) return
      setHabits(h)
      setEntries(e)
      setMoods(m)
    })
    return () => {
      active = false
    }
  }, [])

  const today = todayKey()

  const doneToday = useMemo(() => {
    const set = new Set<string>()
    for (const e of entries) if (e.date === today) set.add(e.habitId)
    return set
  }, [entries, today])

  const streaksByHabit = useMemo(() => {
    const map = new Map<string, { current: number; longest: number }>()
    if (!habits) return map
    for (const habit of habits) {
      const dates = new Set(entries.filter((e) => e.habitId === habit.id).map((e) => e.date))
      map.set(habit.id, computeStreaks(dates))
    }
    return map
  }, [habits, entries])

  const toggleHabit = useCallback(
    async (habitId: string) => {
      const done = doneToday.has(habitId)
      setEntries((prev) =>
        done
          ? prev.filter((e) => !(e.habitId === habitId && e.date === today))
          : [...prev, { habitId, date: today }],
      )
      await setEntry(habitId, today, !done)
    },
    [doneToday, today],
  )

  const saveHabit = useCallback(
    async (draft: { id?: string; name: string; emoji: string; color: string }) => {
      if (draft.id) {
        const existing = habits?.find((h) => h.id === draft.id)
        if (!existing) return
        const updated = { ...existing, name: draft.name, emoji: draft.emoji, color: draft.color }
        setHabits((prev) => (prev ? prev.map((h) => (h.id === draft.id ? updated : h)) : prev))
        await updateHabit(updated)
      } else {
        const habit = await addHabit(draft.name, draft.emoji, draft.color)
        setHabits((prev) => [...(prev ?? []), habit])
      }
      setEditor(null)
    },
    [habits],
  )

  const removeHabit = useCallback(async (id: string) => {
    setHabits((prev) => (prev ? prev.filter((h) => h.id !== id) : prev))
    setEntries((prev) => prev.filter((e) => e.habitId !== id))
    await deleteHabit(id)
    setEditor(null)
  }, [])

  const saveMood = useCallback(
    async (level: number, note: string) => {
      const entry: MoodEntry = { date: today, level, note, updatedAt: Date.now() }
      setMoods((prev) => [...prev.filter((m) => m.date !== today), entry])
      await setMood(entry)
    },
    [today],
  )

  const todayMood = moods.find((m) => m.date === today) ?? null

  return (
    <div className="min-h-dvh">
      <div className="mx-auto w-full max-w-[430px] px-4 pt-6 pb-28">
        {habits === null ? (
          <div aria-hidden className="space-y-3 pt-4">
            <div className="h-4 w-32 animate-pulse rounded bg-card" />
            <div className="h-24 animate-pulse rounded-2xl bg-card" />
            <div className="h-24 animate-pulse rounded-2xl bg-card" />
          </div>
        ) : tab === 'today' ? (
          <TodayScreen
            habits={habits}
            doneToday={doneToday}
            streaksByHabit={streaksByHabit}
            mood={todayMood}
            onToggle={toggleHabit}
            onEdit={(habit) => setEditor({ habit })}
            onAdd={() => setEditor({ habit: null })}
            onMood={saveMood}
          />
        ) : tab === 'week' ? (
          <WeekScreen habits={habits} entries={entries} moods={moods} />
        ) : (
          <SettingsScreen />
        )}
      </div>

      <BottomNav tab={tab} onChange={setTab} />

      {editor && (
        <HabitEditor
          habit={editor.habit}
          onSave={saveHabit}
          onDelete={removeHabit}
          onClose={() => setEditor(null)}
        />
      )}
    </div>
  )
}
