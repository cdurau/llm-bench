import type { CSSProperties } from 'react'
import { habitColor } from '../lib/palette'
import type { Habit, HabitStreaks } from '../lib/types'
import { CheckIcon, FlameIcon, PencilIcon } from './Icons'

interface HabitCardProps {
  habit: Habit
  index: number
  done: boolean
  streaks: HabitStreaks
  onToggle: () => void
  onEdit: () => void
}

function days(n: number): string {
  return n === 1 ? 'Tag' : 'Tage'
}

export function HabitCard({ habit, index, done, streaks, onToggle, onEdit }: HabitCardProps) {
  const color = habitColor(habit.color)
  const vars = {
    '--index': index,
    '--habit': color.base,
    '--habit-dark': color.dark,
    '--habit-tint': color.tint,
    '--habit-tint-dark': color.tintDark,
  } as CSSProperties

  return (
    <li className="rise" style={vars}>
      <div
        className={`card flex items-center gap-3 p-3 pr-4 transition-colors duration-300 ${
          done ? 'bg-(--habit-tint) dark:bg-(--habit-tint-dark)' : ''
        }`}
      >
        <button
          type="button"
          onClick={onToggle}
          aria-pressed={done}
          aria-label={
            done
              ? `${habit.name}: erledigt, wieder zurücknehmen`
              : `${habit.name}: als erledigt markieren`
          }
          className={`grid size-11 shrink-0 cursor-pointer place-items-center rounded-full border-2 transition-colors duration-200 ${
            done ? 'check-pop border-transparent' : ''
          } ${done ? 'bg-(--habit) dark:bg-(--habit-dark)' : ''}`}
          style={done ? undefined : { borderColor: 'var(--habit, var(--line))' }}
        >
          <CheckIcon
            done={done}
            className={`size-5 ${done ? 'text-white dark:text-canvas' : 'text-transparent'}`}
          />
        </button>

        <button
          type="button"
          onClick={onEdit}
          className="flex min-w-0 flex-1 cursor-pointer items-center gap-3 rounded-lg py-1 text-left"
        >
          <span className="text-2xl leading-none" aria-hidden="true">
            {habit.emoji}
          </span>
          <span className="min-w-0 flex-1">
            <span className={`block truncate font-medium transition-colors ${done ? 'text-ink' : ''}`}>
              {habit.name}
            </span>
            {(streaks.current > 0 || streaks.longest > 0) && (
              <span className="mt-0.5 flex items-center gap-2.5 text-xs text-ink-soft">
                {streaks.current > 0 && (
                  <span
                    className="inline-flex items-center gap-1 font-medium"
                    title={`Aktuelle Serie: ${streaks.current} ${days(streaks.current)}`}
                  >
                    <FlameIcon className="size-3.5 text-mood-line" />
                    {streaks.current}&nbsp;{days(streaks.current)}
                  </span>
                )}
                {streaks.longest > 0 && (
                  <span title={`Längste Serie: ${streaks.longest} ${days(streaks.longest)}`}>
                    Rekord {streaks.longest}
                  </span>
                )}
              </span>
            )}
          </span>
        </button>

        <PencilIcon className="size-4 shrink-0 text-ink-soft opacity-50" />
      </div>
    </li>
  )
}