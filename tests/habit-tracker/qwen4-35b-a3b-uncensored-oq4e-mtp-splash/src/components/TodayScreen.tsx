import { useMemo, useState } from 'react'
import type { AppData } from '../useAppData'
import type { Habit } from '../types'
import { formatLongToday, todayKey } from '../dates'
import { HabitRow } from './HabitRow'
import { HabitSheet } from './HabitSheet'
import { MoodCard } from './MoodCard'
import { EmptyState } from './EmptyState'
import { PlusIcon } from './icons'

export function TodayScreen({ data }: { data: AppData }) {
  const today = todayKey()
  const [sheetOpen, setSheetOpen] = useState(false)
  const [editing, setEditing] = useState<Habit | null>(null)

  const doneToday = useMemo(
    () => new Set(data.checkins.filter((c) => c.date === today).map((c) => c.habitId)),
    [data.checkins, today],
  )
  const doneDatesByHabit = useMemo(() => {
    const map = new Map<string, Set<string>>()
    for (const c of data.checkins) {
      if (!map.has(c.habitId)) map.set(c.habitId, new Set())
      map.get(c.habitId)!.add(c.date)
    }
    return map
  }, [data.checkins])

  const mood = data.moods.find((m) => m.date === today)
  const total = data.habits.length
  const done = data.habits.filter((h) => doneToday.has(h.id)).length

  return (
    <div className="space-y-5">
      <header className="animate-rise">
        <p className="text-xs font-medium uppercase tracking-[0.12em] text-ink-soft">Heute</p>
        <h1 className="mt-1 text-[26px] font-semibold leading-tight tracking-tight">
          {formatLongToday()}
        </h1>
        <p className="mt-1 text-sm text-ink-soft" role="status">
          {total === 0
            ? 'Noch keine Habits'
            : `${done} von ${total} erledigt`}
        </p>
        {total > 0 ? (
          <div
            className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-line"
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={total}
            aria-valuenow={done}
            aria-label="Fortschritt heute"
          >
            <div
              className="h-full rounded-full bg-accent transition-[width] duration-500"
              style={{ width: `${(done / total) * 100}%` }}
            />
          </div>
        ) : null}
      </header>

      <MoodCard mood={mood} onSet={data.setMood} />

      {total === 0 ? (
        <EmptyState
          title="Ruhiger Start"
          hint="Lege dein erstes Habit an — zum Beispiel Wasser trinken oder fünf Minuten lesen."
          action={
            <button
              type="button"
              onClick={() => setSheetOpen(true)}
              className="flex h-12 items-center gap-2 rounded-xl bg-ink px-5 text-sm font-semibold text-canvas transition-transform active:scale-[0.98]"
            >
              <PlusIcon className="h-4 w-4" />
              Habit anlegen
            </button>
          }
        />
      ) : (
        <ul className="space-y-2.5">
          {data.habits.map((habit, i) => (
            <HabitRow
              key={habit.id}
              habit={habit}
              done={doneToday.has(habit.id)}
              doneDates={doneDatesByHabit.get(habit.id) ?? new Set()}
              index={i}
              onToggle={() => void data.toggleCheckin(habit.id, today)}
              onEdit={() => {
                setEditing(habit)
                setSheetOpen(true)
              }}
            />
          ))}
        </ul>
      )}

      {total > 0 ? (
        <button
          type="button"
          onClick={() => {
            setEditing(null)
            setSheetOpen(true)
          }}
          className="flex h-12 w-full items-center justify-center gap-2 rounded-2xl border border-dashed border-line text-sm font-medium text-ink-soft transition-colors hover:border-accent hover:text-accent-ink"
        >
          <PlusIcon className="h-4 w-4" />
          Neues Habit
        </button>
      ) : null}

      {sheetOpen ? (
        <HabitSheet
          habit={editing}
          onSave={async (name, emoji, color) => {
            if (editing) {
              await data.updateHabit({ ...editing, name, emoji, color })
            } else {
              await data.addHabit(name, emoji, color)
            }
          }}
          onDelete={editing ? () => data.removeHabit(editing.id) : undefined}
          onClose={() => setSheetOpen(false)}
        />
      ) : null}
    </div>
  )
}