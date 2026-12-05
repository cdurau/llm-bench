import { useStore } from '../store'
import { colorById } from '../lib/colors'
import { pluralDays } from '../lib/dates'
import type { Habit } from '../types'
import { CheckIcon, FlameIcon } from './icons'

interface Props {
  habit: Habit
  index: number
  onEdit: (habit: Habit) => void
}

export function HabitRow({ habit, index, onEdit }: Props) {
  const { checkins, toggleCheckin, streaks, today } = useStore()
  const color = colorById(habit.colorId)
  const done = checkins.has(`${habit.id}|${today}`)
  const streak = streaks[habit.id]

  return (
    <li className="reveal" style={{ animationDelay: `${Math.min(index, 8) * 60}ms` }}>
      <div className="flex items-center gap-3 rounded-2xl border border-line bg-surface p-3 shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
        <button
          type="button"
          onClick={() => onEdit(habit)}
          aria-label={`${habit.name} bearbeiten`}
          className="flex min-w-0 flex-1 items-center gap-3 rounded-xl py-0.5 text-left"
        >
          <span
            className="grid h-11 w-11 shrink-0 place-items-center rounded-xl text-xl"
            style={{ backgroundColor: `color-mix(in srgb, ${color.dot} 14%, var(--surface))` }}
          >
            {habit.emoji}
          </span>
          <span className="min-w-0">
            <span className="block truncate font-medium">{habit.name}</span>
            <span className="mt-0.5 flex items-center gap-1 text-xs text-muted">
              {streak && streak.current > 0 ? (
                <>
                  <FlameIcon className="h-3.5 w-3.5 text-accent" />
                  <span className="font-medium text-ink/80">
                    {streak.current} {pluralDays(streak.current)}
                  </span>
                  Serie
                  {streak.best > streak.current ? (
                    <span className="ml-1.5">
                      · Länge {streak.best} {pluralDays(streak.best)}
                    </span>
                  ) : null}
                </>
              ) : (
                <span>Noch keine Serie — leg heute los</span>
              )}
            </span>
          </span>
        </button>
        <button
          type="button"
          onClick={() => void toggleCheckin(habit.id, today)}
          aria-pressed={done}
          aria-label={done ? `${habit.name} wieder öffnen` : `${habit.name} abhaken`}
          className="grid h-12 w-12 shrink-0 place-items-center rounded-full border-2 transition-colors duration-200"
          style={{
            borderColor: color.dot,
            backgroundColor: done ? color.dot : 'transparent',
          }}
        >
          {done ? <CheckIcon className="pop h-6 w-6 text-white" /> : null}
        </button>
      </div>
    </li>
  )
}