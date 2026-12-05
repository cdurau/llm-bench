import type { CSSProperties } from 'react'
import type { Habit } from '../types'
import { colorById } from '../palette'
import { pluralDays } from '../dates'
import { bestStreak, currentStreak } from '../streaks'
import { CheckIcon, FlameIcon, PencilIcon } from './icons'

export function HabitRow({
  habit,
  done,
  doneDates,
  index,
  onToggle,
  onEdit,
}: {
  habit: Habit
  done: boolean
  doneDates: ReadonlySet<string>
  index: number
  onToggle: () => void
  onEdit: () => void
}) {
  const color = colorById(habit.color)
  const current = currentStreak(doneDates)
  const best = bestStreak(doneDates)

  return (
    <li
      className="animate-rise flex items-stretch gap-1 rounded-2xl border border-line bg-surface p-2 shadow-[0_1px_2px_rgba(0,0,0,0.03)]"
      style={{ '--index': index } as CSSProperties}
    >
      <button
        type="button"
        onClick={onToggle}
        aria-pressed={done}
        className="flex min-h-14 min-w-0 flex-1 items-center gap-3 rounded-xl py-1 pl-2 text-left"
      >
        <span
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-xl"
          style={{ backgroundColor: color.soft }}
          aria-hidden
        >
          {habit.emoji}
        </span>
        <span className="min-w-0 flex-1">
          <span
            className={`block truncate text-[15px] font-semibold tracking-tight ${
              done ? 'text-ink-soft line-through decoration-1' : ''
            }`}
          >
            {habit.name}
          </span>
          <span className="mt-0.5 flex items-center gap-1.5 text-xs text-ink-soft">
            <FlameIcon className="h-3.5 w-3.5 shrink-0" />
            {current > 0 ? (
              <span>
                {pluralDays(current)} Serie
                {best > current ? ` · Rekord ${pluralDays(best)}` : ''}
              </span>
            ) : best > 0 ? (
              <span>Rekord: {pluralDays(best)}</span>
            ) : (
              <span>Noch keine Serie</span>
            )}
          </span>
        </span>
      </button>

      <button
        type="button"
        onClick={onEdit}
        aria-label={`${habit.name} bearbeiten`}
        className="flex h-11 w-11 shrink-0 items-center justify-center self-center rounded-full text-ink-soft transition-colors hover:text-ink"
      >
        <PencilIcon className="h-4 w-4" />
      </button>

      <button
        type="button"
        onClick={onToggle}
        aria-label={done ? `${habit.name} wieder öffnen` : `${habit.name} abhaken`}
        aria-pressed={done}
        className={`flex h-11 w-11 shrink-0 items-center justify-center self-center rounded-full border transition-colors ${
          done ? 'border-transparent' : 'border-line bg-canvas'
        }`}
        style={done ? { backgroundColor: color.hex } : undefined}
      >
        {done ? (
          <CheckIcon className="check-draw h-4 w-4 text-white" />
        ) : null}
      </button>
    </li>
  )
}