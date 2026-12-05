import { useEffect, useRef, useState } from 'react'
import { EMOJI_CHOICES, HABIT_COLORS, type Habit, type HabitColor } from '../lib/types'
import { CloseIcon, TrashIcon } from './icons'

interface Props {
  habit: Habit | null // null = neu anlegen
  onSave: (draft: { name: string; emoji: string; color: HabitColor }) => void
  onDelete?: (habit: Habit) => void
  onClose: () => void
}

export default function HabitSheet({ habit, onSave, onDelete, onClose }: Props) {
  const [name, setName] = useState(habit?.name ?? '')
  const [emoji, setEmoji] = useState(habit?.emoji ?? EMOJI_CHOICES[0])
  const [color, setColor] = useState<HabitColor>(habit?.color ?? 'sage')
  const [confirmDelete, setConfirmDelete] = useState(false)
  const nameRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    nameRef.current?.focus()
  }, [])

  const valid = name.trim().length > 0

  return (
    <div
      className="fixed inset-0 z-30 flex items-end justify-center bg-ink/25 backdrop-blur-[2px] dark:bg-black/50"
      role="dialog"
      aria-modal="true"
      aria-label={habit ? 'Habit bearbeiten' : 'Neuen Habit anlegen'}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="max-h-[92dvh] w-full max-w-md overflow-y-auto rounded-t-[24px] bg-surface p-6 pb-8 dark:bg-surface-dark">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-xl font-semibold tracking-tight">
            {habit ? 'Habit bearbeiten' : 'Neuer Habit'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Schließen"
            className="flex h-11 w-11 items-center justify-center rounded-full text-ink-faint transition-colors hover:bg-canvas dark:text-ink-faint-dark dark:hover:bg-canvas-dark"
          >
            <CloseIcon className="h-5 w-5" />
          </button>
        </div>

        <label className="mb-1 block text-sm font-medium text-ink-soft dark:text-ink-soft-dark">
          Name
        </label>
        <input
          ref={nameRef}
          value={name}
          onChange={(e) => setName(e.target.value)}
          maxLength={40}
          placeholder="Zum Beispiel: Früh aufstehen"
          className="mb-5 w-full rounded-xl border border-line bg-canvas px-4 py-3 text-base outline-none placeholder:text-ink-faint focus:border-accent dark:border-line-dark dark:bg-canvas-dark dark:placeholder:text-ink-faint-dark dark:focus:border-accent-dark"
        />

        <p className="mb-2 text-sm font-medium text-ink-soft dark:text-ink-soft-dark">Symbol</p>
        <div className="mb-5 grid grid-cols-8 gap-1.5" role="radiogroup" aria-label="Symbol wählen">
          {EMOJI_CHOICES.map((e) => (
            <button
              key={e}
              type="button"
              role="radio"
              aria-checked={emoji === e}
              onClick={() => setEmoji(e)}
              className={`flex h-11 w-11 items-center justify-center rounded-xl text-xl transition-colors ${
                emoji === e
                  ? 'bg-accent-soft dark:bg-accent-soft-dark ring-1 ring-accent/40 dark:ring-accent-dark/40'
                  : 'hover:bg-canvas dark:hover:bg-canvas-dark'
              }`}
            >
              {e}
            </button>
          ))}
        </div>

        <p className="mb-2 text-sm font-medium text-ink-soft dark:text-ink-soft-dark">Farbe</p>
        <div className="mb-6 flex gap-2.5" role="radiogroup" aria-label="Farbe wählen">
          {(Object.keys(HABIT_COLORS) as HabitColor[]).map((c) => (
            <button
              key={c}
              type="button"
              role="radio"
              aria-checked={color === c}
              aria-label={HABIT_COLORS[c].label}
              onClick={() => setColor(c)}
              className={`flex h-11 w-11 items-center justify-center rounded-full transition-transform ${
                color === c ? 'scale-105 ring-2 ring-offset-2 ring-offset-surface dark:ring-offset-surface-dark' : ''
              }`}
              style={
                {
                  backgroundColor: HABIT_COLORS[c].dot,
                  '--tw-ring-color': HABIT_COLORS[c].dot,
                } as React.CSSProperties
              }
            />
          ))}
        </div>

        <div className="flex gap-3">
          {habit && onDelete && (
            <button
              type="button"
              onClick={() => {
                if (confirmDelete) onDelete(habit)
                else setConfirmDelete(true)
              }}
              className={`flex min-h-[48px] items-center gap-2 rounded-xl px-4 text-sm font-medium transition-colors ${
                confirmDelete
                  ? 'bg-[#9F2F2D] text-white'
                  : 'border border-line text-ink-soft hover:bg-canvas dark:border-line-dark dark:text-ink-soft-dark dark:hover:bg-canvas-dark'
              }`}
            >
              <TrashIcon className="h-4.5 w-4.5" />
              {confirmDelete ? 'Wirklich löschen?' : 'Löschen'}
            </button>
          )}
          <button
            type="button"
            disabled={!valid}
            onClick={() => valid && onSave({ name: name.trim(), emoji, color })}
            className="min-h-[48px] flex-1 rounded-xl bg-ink px-4 text-sm font-semibold text-white transition-transform active:scale-[0.98] disabled:opacity-40 dark:bg-ink-dark dark:text-canvas-dark"
          >
            {habit ? 'Speichern' : 'Anlegen'}
          </button>
        </div>
      </div>
    </div>
  )
}