import { useState } from 'react'
import { HABIT_COLORS, MOOD_EMOJI, MOOD_LABEL, type Habit, type Mood } from '../lib/types'
import { PencilIcon } from './icons'

interface Props {
  mood: Mood | undefined
  onSetMood: (value: Mood['value'], note?: string) => void
}

export default function MoodCard({ mood, onSetMood }: Props) {
  const [editing, setEditing] = useState(false)
  const [note, setNote] = useState('')

  if (mood && !editing) {
    return (
      <section className="rise rounded-card border border-line bg-surface p-5 dark:border-line-dark dark:bg-surface-dark">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-3xl" aria-hidden="true">
              {MOOD_EMOJI[mood.value]}
            </span>
            <div>
              <p className="font-semibold">Stimmung: {MOOD_LABEL[mood.value]}</p>
              {mood.note && (
                <p className="text-sm text-ink-soft dark:text-ink-soft-dark">{mood.note}</p>
              )}
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              setNote(mood.note ?? '')
              setEditing(true)
            }}
            className="min-h-[44px] rounded-lg px-3 text-sm font-medium text-accent transition-colors hover:bg-accent-soft dark:text-accent-dark dark:hover:bg-accent-soft-dark"
          >
            Ändern
          </button>
        </div>
      </section>
    )
  }

  return (
    <section className="rise rounded-card border border-line bg-surface p-5 dark:border-line-dark dark:bg-surface-dark">
      <p className="mb-3 font-semibold">Wie geht's dir heute?</p>
      <div className="flex justify-between gap-1" role="radiogroup" aria-label="Stimmung wählen">
        {([1, 2, 3, 4, 5] as const).map((v) => (
          <button
            key={v}
            type="button"
            role="radio"
            aria-checked={mood?.value === v}
            aria-label={`${MOOD_LABEL[v]} ${MOOD_EMOJI[v]}`}
            onClick={() => onSetMood(v, note.trim() || undefined)}
            className={`check-pop flex h-12 w-12 items-center justify-center rounded-2xl text-2xl transition-colors ${
              mood?.value === v
                ? 'bg-accent-soft dark:bg-accent-soft-dark'
                : 'hover:bg-canvas dark:hover:bg-canvas-dark'
            }`}
          >
            {MOOD_EMOJI[v]}
          </button>
        ))}
      </div>
      <input
        value={note}
        onChange={(e) => setNote(e.target.value)}
        maxLength={80}
        placeholder="Notiz (optional) – wird mit der nächsten Auswahl gespeichert"
        aria-label="Notiz zur Stimmung"
        className="mt-3 w-full rounded-xl border border-line bg-canvas px-4 py-2.5 text-sm outline-none placeholder:text-ink-faint focus:border-accent dark:border-line-dark dark:bg-canvas-dark dark:placeholder:text-ink-faint-dark dark:focus:border-accent-dark"
      />
    </section>
  )
}

interface HabitRowProps {
  habit: Habit
  done: boolean
  streakCurrent: number
  streakLongest: number
  index: number
  onToggle: () => void
  onEdit: () => void
}

export function HabitRow({ habit, done, streakCurrent, streakLongest, index, onToggle, onEdit }: HabitRowProps) {
  const c = HABIT_COLORS[habit.color]
  return (
    <li
      className="rise"
      style={
        {
          '--index': index,
          '--habit-bg': c.bg,
          '--habit-bg-dark': c.bgDark,
          '--habit-fg': c.fg,
          '--habit-fg-dark': c.fgDark,
        } as React.CSSProperties
      }
    >
      <div
        className="flex items-center gap-3 rounded-card border border-line bg-surface p-3.5 dark:border-line-dark dark:bg-surface-dark"
        aria-label={`${habit.name}${done ? ' erledigt' : ''}`}
      >
        <button
          type="button"
          onClick={onToggle}
          aria-pressed={done}
          aria-label={`${habit.name} ${done ? 'als offen markieren' : 'als erledigt markieren'}`}
          className={`check-pop flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border text-2xl ${
            done
              ? 'border-transparent bg-[var(--habit-bg)] dark:bg-[var(--habit-bg-dark)]'
              : 'border-line dark:border-line-dark'
          }`}
        >
          <span aria-hidden="true">{habit.emoji}</span>
        </button>
        <div className="min-w-0 flex-1">
          <p
            className={`truncate font-semibold transition-colors ${
              done ? 'text-ink-faint line-through dark:text-ink-faint-dark' : ''
            }`}
          >
            {habit.name}
          </p>
          <p className="flex items-center gap-1.5 text-xs text-ink-faint dark:text-ink-faint-dark">
            {streakCurrent > 0 ? (
              <span className="inline-flex items-center gap-1 font-medium text-[var(--habit-fg)] dark:text-[var(--habit-fg-dark)]">
                <span
                  aria-hidden="true"
                  className="inline-block h-2 w-2 rounded-full"
                  style={{ backgroundColor: c.dot }}
                />
                {streakCurrent} {streakCurrent === 1 ? 'Tag' : 'Tage'} Serie
              </span>
            ) : (
              <span>Noch keine Serie</span>
            )}
            {streakLongest > 0 && <span aria-hidden="true">·</span>}
            {streakLongest > 0 && (
              <span>
                längste {streakLongest} {streakLongest === 1 ? 'Tag' : 'Tage'}
              </span>
            )}
          </p>
        </div>
        <button
          type="button"
          onClick={onEdit}
          aria-label={`${habit.name} bearbeiten`}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-ink-faint transition-colors hover:bg-canvas dark:text-ink-faint-dark dark:hover:bg-canvas-dark"
        >
          <PencilIcon className="h-5 w-5" />
        </button>
      </div>
    </li>
  )
}