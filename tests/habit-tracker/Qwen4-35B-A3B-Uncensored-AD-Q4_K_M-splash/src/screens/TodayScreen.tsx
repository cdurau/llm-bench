import { useState, type CSSProperties } from 'react'
import { EmptyState } from '../components/EmptyState'
import { HabitCard } from '../components/HabitCard'
import { HabitSheet } from '../components/HabitSheet'
import { PlusIcon } from '../components/Icons'
import { MoodCard } from '../components/MoodCard'
import type { RhythmApi } from '../hooks/useRhythm'
import { formatLong } from '../lib/dates'
import type { Habit } from '../lib/types'

export function TodayScreen({ rhythm }: { rhythm: RhythmApi }) {
  const [sheet, setSheet] = useState<{ open: boolean; habit: Habit | null }>({
    open: false,
    habit: null,
  })
  const done = rhythm.doneCountToday
  const total = rhythm.habits.length
  const closeSheet = () => setSheet({ open: false, habit: null })

  return (
    <div className="pt-10">
      <header className="rise">
        <p className="text-xs font-semibold tracking-[0.16em] text-ink-soft uppercase">Rhythm</p>
        <h1 className="mt-2 font-serif text-3xl tracking-tight">{formatLong(rhythm.today)}</h1>

        {total > 0 && (
          <div className="mt-5">
            <div className="flex items-baseline justify-between gap-3">
              <p className="text-sm font-medium">
                {done} von {total}
              </p>
              <p className="text-sm text-ink-soft">
                {done === total ? 'Alles erledigt' : 'erledigt'}
              </p>
            </div>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-line">
              <div
                className="h-full rounded-full bg-accent transition-[width] duration-500"
                style={{ width: `${total > 0 ? (done / total) * 100 : 0}%` }}
              />
            </div>
          </div>
        )}
      </header>

      {total === 0 ? (
        <EmptyState
          title="Noch keine Habits"
          text="Starte mit einem kleinen Ritual und halte deinen Rhythmus über die Woche."
          actionLabel="Habit anlegen"
          onAction={() => setSheet({ open: true, habit: null })}
        />
      ) : (
        <>
          <ul className="mt-6 space-y-3">
            {rhythm.habits.map((habit, i) => (
              <HabitCard
                key={habit.id}
                habit={habit}
                index={i}
                done={rhythm.isDone(habit.id)}
                streaks={rhythm.streaksOf(habit.id)}
                onToggle={() => void rhythm.toggleToday(habit.id)}
                onEdit={() => setSheet({ open: true, habit })}
              />
            ))}
          </ul>

          <button
            type="button"
            onClick={() => setSheet({ open: true, habit: null })}
            className="rise mt-3 flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-2xl border border-dashed border-line text-sm font-medium text-ink-soft transition-colors hover:border-ink-soft/50 hover:text-ink"
            style={{ '--index': total } as CSSProperties}
          >
            <PlusIcon className="size-4" />
            Neues Habit
          </button>
        </>
      )}

      <div className="mt-4">
        <MoodCard rhythm={rhythm} />
      </div>

      {sheet.open && (
        <HabitSheet
          key={sheet.habit?.id ?? 'neu'}
          habit={sheet.habit}
          onClose={closeSheet}
          onSubmit={(input) => {
            if (sheet.habit) void rhythm.updateHabit(sheet.habit.id, input)
            else void rhythm.addHabit(input)
            closeSheet()
          }}
          onDelete={
            sheet.habit
              ? () => {
                  void rhythm.deleteHabit(sheet.habit!.id)
                  closeSheet()
                }
              : undefined
          }
        />
      )}
    </div>
  )
}