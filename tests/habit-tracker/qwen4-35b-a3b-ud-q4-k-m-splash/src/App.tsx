import { useEffect, useMemo, useState } from 'react'
import BottomNav, { type Tab } from './components/BottomNav'
import HabitSheet from './components/HabitSheet'
import MoodCard, { HabitRow } from './components/TodayScreen'
import SettingsScreen from './components/SettingsScreen'
import WeekScreen, { type WeekPoint } from './components/WeekScreen'
import { PlusIcon } from './components/icons'
import {
  completionKey,
  deleteHabit,
  listCompletions,
  listHabits,
  listMoods,
  putHabit,
  setCompletion,
  putMood,
} from './lib/db'
import { dateKey, formatToday, lastNDays, todayKey, weekdayLabel } from './lib/date'
import { computeStreaks } from './lib/streaks'
import { useTheme } from './lib/theme'
import type { Habit, HabitColor, Mood } from './lib/types'

type SheetState = { open: false } | { open: true; habit: Habit | null }

export default function App() {
  const { mode, dark, setMode } = useTheme()
  const [tab, setTab] = useState<Tab>('today')
  const [habits, setHabits] = useState<Habit[]>([])
  const [done, setDone] = useState<Set<string>>(new Set())
  const [moods, setMoods] = useState<Mood[]>([])
  const [loading, setLoading] = useState(true)
  const [sheet, setSheet] = useState<SheetState>({ open: false })

  const today = todayKey()

  useEffect(() => {
    let cancelled = false
    Promise.all([listHabits(), listCompletions(), listMoods()]).then(([h, c, m]) => {
      if (cancelled) return
      setHabits(h)
      setDone(new Set(c.map((x) => completionKey(x.habitId, x.date))))
      setMoods(m)
      setLoading(false)
    })
    return () => {
      cancelled = true
    }
  }, [])

  const doneToday = habits.filter((h) => done.has(completionKey(h.id, today))).length

  // Spiegelt die Completions als Liste für die Streak-Berechnung.
  const completionList = useMemo(() => {
    const list: Array<{ habitId: string; date: string }> = []
    for (const key of done) {
      const [habitId, date] = key.split('|')
      list.push({ habitId, date })
    }
    return list
  }, [done])

  const streaksByHabit = useMemo(() => {
    const map = new Map<string, { current: number; longest: number }>()
    for (const h of habits) {
      const dates = new Set<string>()
      for (const c of completionList) {
        if (c.habitId === h.id) dates.add(c.date)
      }
      map.set(h.id, computeStreaks(dates, today))
    }
    return map
  }, [habits, completionList, today])

  const weekData: WeekPoint[] = useMemo(() => {
    const moodByDate = new Map(moods.map((m) => [m.date, m]))
    return lastNDays(7).map((d) => {
      const key = dateKey(d)
      const count = habits.filter((h) => done.has(completionKey(h.id, key))).length
      const mood = moodByDate.get(key)?.value
      return {
        label: weekdayLabel(d),
        date: key,
        done: habits.length > 0 ? count : 0,
        mood,
      }
    })
  }, [habits, done, moods])

  const todayMood = moods.find((m) => m.date === today)

  async function toggleHabit(habitId: string) {
    const key = completionKey(habitId, today)
    const nowDone = !done.has(key)
    setDone((prev) => {
      const next = new Set(prev)
      if (nowDone) next.add(key)
      else next.delete(key)
      return next
    })
    await setCompletion(habitId, today, nowDone)
  }

  async function saveHabit(draft: { name: string; emoji: string; color: HabitColor }) {
    if (sheet.open && sheet.habit) {
      const updated = { ...sheet.habit, ...draft }
      setHabits((prev) => prev.map((h) => (h.id === updated.id ? updated : h)))
      await putHabit(updated)
    } else {
      const habit: Habit = {
        id: crypto.randomUUID(),
        name: draft.name,
        emoji: draft.emoji,
        color: draft.color,
        createdAt: new Date().toISOString(),
        order: habits.length,
      }
      setHabits((prev) => [...prev, habit])
      await putHabit(habit)
    }
    setSheet({ open: false })
  }

  async function removeHabit(habit: Habit) {
    setHabits((prev) => prev.filter((h) => h.id !== habit.id))
    setDone((prev) => {
      const next = new Set(prev)
      for (const key of prev) if (key.startsWith(`${habit.id}|`)) next.delete(key)
      return next
    })
    await deleteHabit(habit.id)
    setSheet({ open: false })
  }

  async function saveMood(value: Mood['value'], note?: string) {
    const mood: Mood = { date: today, value, note }
    setMoods((prev) => [...prev.filter((m) => m.date !== today), mood])
    await putMood(mood)
  }

  return (
    <div className="mx-auto min-h-dvh max-w-md px-4 pb-28 pt-8 sm:pt-12">
      {loading ? (
        <p className="mt-16 text-center text-ink-faint dark:text-ink-faint-dark">Lädt …</p>
      ) : tab === 'today' ? (
        <div className="space-y-4">
          <header className="rise flex items-end justify-between gap-3">
            <div>
              <h1 className="text-2xl font-semibold tracking-tight">
                {formatToday(new Date())}
              </h1>
              <p className="text-sm text-ink-faint dark:text-ink-faint-dark">
                {habits.length === 0
                  ? 'Noch keine Habits'
                  : doneToday === habits.length
                    ? 'Alles erledigt – stark!'
                    : `${doneToday} von ${habits.length} erledigt`}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setSheet({ open: true, habit: null })}
              aria-label="Neuen Habit anlegen"
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-ink text-white transition-transform active:scale-95 dark:bg-ink-dark dark:text-canvas-dark"
            >
              <PlusIcon className="h-6 w-6" />
            </button>
          </header>

          <MoodCard mood={todayMood} onSetMood={saveMood} />

          {habits.length === 0 ? (
            <section className="rise rounded-card border border-line bg-surface p-8 text-center dark:border-line-dark dark:bg-surface-dark">
              <p className="mx-auto mb-1 max-w-60 font-medium">Deine Liste ist noch leer.</p>
              <p className="mb-5 text-sm text-ink-faint dark:text-ink-faint-dark">
                Lege dein erstes Ritual an – klein fängt gut an.
              </p>
              <button
                type="button"
                onClick={() => setSheet({ open: true, habit: null })}
                className="min-h-[48px] rounded-xl bg-ink px-6 text-sm font-semibold text-white transition-transform active:scale-[0.98] dark:bg-ink-dark dark:text-canvas-dark"
              >
                Ersten Habit anlegen
              </button>
            </section>
          ) : (
            <ul className="space-y-2.5">
              {habits.map((h, i) => (
                <HabitRow
                  key={h.id}
                  habit={h}
                  index={i}
                  done={done.has(completionKey(h.id, today))}
                  streakCurrent={streaksByHabit.get(h.id)?.current ?? 0}
                  streakLongest={streaksByHabit.get(h.id)?.longest ?? 0}
                  onToggle={() => toggleHabit(h.id)}
                  onEdit={() => setSheet({ open: true, habit: h })}
                />
              ))}
            </ul>
          )}
        </div>
      ) : tab === 'week' ? (
        <WeekScreen data={weekData} totalHabits={habits.length} dark={dark} />
      ) : (
        <SettingsScreen mode={mode} onModeChange={setMode} />
      )}

      <BottomNav tab={tab} onChange={setTab} />

      {sheet.open && (
        <HabitSheet
          habit={sheet.habit}
          onSave={saveHabit}
          onDelete={sheet.habit ? removeHabit : undefined}
          onClose={() => setSheet({ open: false })}
        />
      )}
    </div>
  )
}