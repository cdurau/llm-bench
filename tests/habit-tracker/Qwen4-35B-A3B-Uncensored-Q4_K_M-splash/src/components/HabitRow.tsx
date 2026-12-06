import { useState } from 'react'
import type { Habit } from '../lib/db'
import { habitColor } from '../lib/colors'

export default function HabitRow({
  habit,
  done,
  streaks,
  onToggle,
  onEdit,
}: {
  habit: Habit
  done: boolean
  streaks: { current: number; longest: number }
  onToggle: () => void
  onEdit: () => void
}) {
  const [popping, setPopping] = useState(false)
  const color = habitColor(habit.color)

  const streakText =
    streaks.current > 0 || streaks.longest > 0
      ? streaks.current > 0
        ? `Serie: ${streaks.current} ${streaks.current === 1 ? 'Tag' : 'T'} · Rekord: ${streaks.longest}`
        : `Rekord: ${streaks.longest} ${streaks.longest === 1 ? 'Tag' : 'T'} · Serie ruht`
      : null

  return (
    <div
      className={`flex items-center gap-3 rounded-2xl border px-4 py-3 shadow-[0_1px_3px_rgba(0,0,0,0.03)] transition-colors ${
        done ? 'border-line bg-accent-soft/60' : 'border-line bg-card'
      }`}
    >
      <div
        aria-hidden
        className="flex size-11 shrink-0 items-center justify-center rounded-xl text-xl"
        style={{ background: color.bg }}
      >
        {habit.emoji}
      </div>

      <button
        type="button"
        onClick={onEdit}
        className="min-h-11 flex-1 cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      >
        <span
          className={`block truncate text-[15px] font-semibold transition-opacity ${
            done ? 'text-muted' : ''
          }`}
        >
          {habit.name}
        </span>
        {streakText && (
          <span className="mt-0.5 block truncate text-xs text-muted">{streakText}</span>
        )}
      </button>

      <button
        type="button"
        onClick={() => {
          if (!done) setPopping(true)
          onToggle()
        }}
        aria-pressed={done}
        aria-label={`${habit.name} ${done ? 'als erledigt markieren' : 'abhaken'}`}
        className="flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      >
        <span
          className={`flex size-7 items-center justify-center rounded-full border-2 transition-colors ${
            popping ? 'check-pop' : ''
          } ${done ? '' : 'border-line'}`}
          style={done ? { background: color.fill, borderColor: color.fill } : undefined}
          onAnimationEnd={() => setPopping(false)}
        >
          {done && (
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#fff"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden
            >
              <path d="m5 12.5 4.5 4.5L19 7.5" />
            </svg>
          )}
        </span>
      </button>
    </div>
  )
}
