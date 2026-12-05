import { useState } from 'react'
import { useStore } from '../store'
import { formatLongDate } from '../lib/dates'
import type { Habit } from '../types'
import { EmptyState } from './EmptyState'
import { HabitEditor } from './HabitEditor'
import { HabitRow } from './HabitRow'
import { MoodCard } from './MoodCard'
import { PlusIcon, SparkleIcon } from './icons'

export function TodayScreen() {
  const { habits, checkins, today } = useStore()
  const [creating, setCreating] = useState(false)
  const [editing, setEditing] = useState<Habit | null>(null)

  const total = habits.length
  const done = habits.filter((h) => checkins.has(`${h.id}|${today}`)).length
  const percent = total > 0 ? Math.round((done / total) * 100) : 0

  return (
    <>
      <header className="pt-9 pb-5">
        <p className="text-xs font-semibold tracking-[0.14em] text-accent uppercase">Rhythm</p>
        <h1 className="mt-1.5 text-[26px] leading-tight font-semibold tracking-tight">
          {formatLongDate(today)}
        </h1>
        {total > 0 ? (
          <div className="mt-4">
            <div className="flex items-baseline justify-between gap-3 text-sm">
              <span className="font-medium">
                {done} von {total}
              </span>
              {done === total ? (
                <span className="font-medium text-accent">Alle erledigt</span>
              ) : (
                <span className="text-muted">{percent} %</span>
              )}
            </div>
            <div
              role="progressbar"
              aria-valuemin={0}
              aria-valuemax={total}
              aria-valuenow={done}
              aria-label="Fortschritt heute"
              className="mt-2 h-1.5 overflow-hidden rounded-full bg-line"
            >
              <div
                className="h-full rounded-full bg-accent transition-[width] duration-500 ease-out"
                style={{ width: `${percent}%` }}
              />
            </div>
          </div>
        ) : null}
      </header>

      <MoodCard />

      {total === 0 ? (
        <div className="mt-4">
          <EmptyState
            icon={<SparkleIcon className="h-7 w-7" />}
            title="Noch keine Habits"
            text="Lege dein erstes Habit an — kleine Schritte, die täglich zählen."
            action={
              <button
                type="button"
                onClick={() => setCreating(true)}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-accent px-5 text-[15px] font-semibold text-accent-contrast transition-[transform,opacity] hover:opacity-90 active:scale-[0.98]"
              >
                <PlusIcon className="h-4 w-4" />
                Erstes Habit anlegen
              </button>
            }
          />
        </div>
      ) : (
        <>
          <ul className="mt-4 space-y-2.5">
            {habits.map((habit, i) => (
              <HabitRow key={habit.id} habit={habit} index={i} onEdit={setEditing} />
            ))}
          </ul>
          <button
            type="button"
            onClick={() => setCreating(true)}
            className="mt-3 flex min-h-[50px] w-full items-center justify-center gap-2 rounded-2xl border border-dashed border-line text-sm font-medium text-muted transition-colors hover:border-accent hover:text-accent"
          >
            <PlusIcon className="h-4 w-4" />
            Neues Habit
          </button>
        </>
      )}

      {creating || editing ? (
        <HabitEditor
          habit={editing}
          onClose={() => {
            setCreating(false)
            setEditing(null)
          }}
        />
      ) : null}
    </>
  )
}