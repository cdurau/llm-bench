import type { CSSProperties } from 'react'
import type { Habit } from '../types'
import { colorById } from '../lib/colors'
import { computeStreaks } from '../lib/streaks'

interface Props {
  habit: Habit
  done: boolean
  dates: Set<string>
  today: string
  index: number
  onToggle: () => void
  onEdit: () => void
}

export default function HabitRow({ habit, done, dates, today, index, onToggle, onEdit }: Props) {
  const color = colorById(habit.color)
  const { current, longest } = computeStreaks(dates, today)

  return (
    <li
      className="rise flex items-center gap-3 rounded-xl border border-line bg-surface p-3 dark:border-night-line dark:bg-night-surface"
      style={{ '--i': index } as CSSProperties}
    >
      <button
        type="button"
        onClick={onEdit}
        aria-label={`${habit.name} bearbeiten`}
        className={`flex size-11 shrink-0 items-center justify-center rounded-lg text-xl transition-opacity ${color.chip}`}
      >
        <span aria-hidden="true">{habit.emoji}</span>
      </button>

      <button
        type="button"
        onClick={onEdit}
        className="min-w-0 flex-1 py-1 text-left"
      >
        <span
          className={`block truncate text-[15px] font-medium transition-colors ${
            done ? 'text-muted line-through dark:text-night-muted' : 'text-ink-strong dark:text-night-ink'
          }`}
        >
          {habit.name}
        </span>
        <span className="mt-0.5 flex items-center gap-1.5 text-xs text-muted dark:text-night-muted">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 3c1.5 3-1.5 4.5 0 7 1-1 1.5-2 1.5-3.5C15.5 8 17 10 17 13a5 5 0 0 1-10 0c0-4 3.5-6.5 5-10Z" />
          </svg>
          {current > 0 ? (
            <span>
              Serie: {current} {current === 1 ? 'Tag' : 'Tage'}
              {longest > current ? ` · Best: ${longest}` : ''}
            </span>
          ) : (
            <span>Noch keine Serie{longest > 0 ? ` · Best: ${longest}` : ''}</span>
          )}
        </span>
      </button>

      <button
        type="button"
        onClick={onToggle}
        aria-pressed={done}
        aria-label={done ? `${habit.name} als offen markieren` : `${habit.name} als erledigt markieren`}
        className={`flex size-11 shrink-0 items-center justify-center rounded-full border transition-all duration-200 active:scale-95 ${
          done
            ? 'border-transparent'
            : 'border-line bg-transparent hover:border-muted dark:border-night-line'
        }`}
        style={done ? { backgroundColor: color.dot } : undefined}
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke={done ? '#ffffff' : 'currentColor'}
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className={`transition-all duration-200 ${
            done ? 'scale-100 opacity-100 text-white' : 'scale-75 opacity-30 dark:opacity-40'
          }`}
        >
          <path d="m5 12.5 4.5 4.5L19 7.5" />
        </svg>
      </button>
    </li>
  )
}
