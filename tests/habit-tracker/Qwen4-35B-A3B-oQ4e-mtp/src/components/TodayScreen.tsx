import { useState } from 'react'
import { useStore } from '../state/store'
import { longDate } from '../lib/dates'
import HabitRow from './HabitRow'
import HabitSheet from './HabitSheet'
import MoodSection from './MoodSection'
import EmptyState from './EmptyState'
import type { Habit } from '../types'

export default function TodayScreen() {
  const { ready, habits, checkins, today, isDone, addHabit, updateHabit, removeHabit, toggleCheckin } =
    useStore()
  const [sheetOpen, setSheetOpen] = useState(false)
  const [editing, setEditing] = useState<Habit | null>(null)

  if (!ready) {
    return (
      <p className="pt-16 text-center text-sm text-muted dark:text-night-muted" role="status">
        Lädt …
      </p>
    )
  }

  const doneCount = habits.filter((h) => isDone(h.id, today)).length
  const total = habits.length

  const openNew = () => {
    setEditing(null)
    setSheetOpen(true)
  }

  const openEdit = (habit: Habit) => {
    setEditing(habit)
    setSheetOpen(true)
  }

  return (
    <div className="space-y-4">
      <header className="rise flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.08em] text-muted dark:text-night-muted">
            {longDate(today)}
          </p>
          <h1 className="mt-1 font-serif text-3xl tracking-tight text-ink-strong dark:text-night-ink">
            Heute
          </h1>
          {total > 0 && (
            <div className="mt-2">
              <p className="text-sm text-muted dark:text-night-muted">
                {doneCount} von {total} erledigt
              </p>
              <div
                className="mt-1.5 h-1 w-40 overflow-hidden rounded-full bg-line dark:bg-night-line"
                role="progressbar"
                aria-valuenow={doneCount}
                aria-valuemin={0}
                aria-valuemax={total}
                aria-label="Tagesfortschritt"
              >
                <div
                  className="h-full rounded-full bg-accent transition-all duration-500 dark:bg-[#7fb083]"
                  style={{ width: `${total === 0 ? 0 : (doneCount / total) * 100}%` }}
                />
              </div>
            </div>
          )}
        </div>
        <button
          type="button"
          onClick={openNew}
          aria-label="Neues Habit anlegen"
          className="flex size-11 shrink-0 items-center justify-center rounded-full border border-line bg-surface text-ink-strong transition-transform active:scale-95 dark:border-night-line dark:bg-night-surface dark:text-night-ink"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d="M12 5v14M5 12h14" />
          </svg>
        </button>
      </header>

      <MoodSection />

      {total === 0 ? (
        <EmptyState
          title="Noch keine Habits"
          text="Lege dein erstes Habit an — klein anfangen, täglich wiederholen."
          actionLabel="Neues Habit"
          onAction={openNew}
        />
      ) : (
        <ul className="space-y-2.5" aria-label="Habits für heute">
          {habits.map((habit, i) => (
            <HabitRow
              key={habit.id}
              habit={habit}
              index={i}
              done={isDone(habit.id, today)}
              dates={checkins.get(habit.id) ?? new Set<string>()}
              today={today}
              onToggle={() => void toggleCheckin(habit.id, today)}
              onEdit={() => openEdit(habit)}
            />
          ))}
        </ul>
      )}

      <HabitSheet
        open={sheetOpen}
        habit={editing}
        onClose={() => setSheetOpen(false)}
        onSave={async (data) => {
          if (editing) {
            await updateHabit(editing.id, data)
          } else {
            await addHabit(data)
          }
          setSheetOpen(false)
        }}
        onDelete={
          editing
            ? async () => {
                await removeHabit(editing.id)
                setSheetOpen(false)
              }
            : undefined
        }
      />
    </div>
  )
}
