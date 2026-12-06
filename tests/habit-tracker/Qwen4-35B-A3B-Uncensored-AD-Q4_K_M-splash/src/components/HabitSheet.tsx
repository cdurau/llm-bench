import { useEffect, useRef, useState } from 'react'
import { HABIT_COLORS, HABIT_EMOJIS } from '../lib/palette'
import type { Habit, HabitInput } from '../lib/types'
import { XIcon } from './Icons'

interface HabitSheetProps {
  /** `null` = neues Habit. */
  habit: Habit | null
  onClose: () => void
  onSubmit: (input: HabitInput) => void
  onDelete?: () => void
}

export function HabitSheet({ habit, onClose, onSubmit, onDelete }: HabitSheetProps) {
  const [name, setName] = useState(habit?.name ?? '')
  const [emoji, setEmoji] = useState(habit?.emoji ?? HABIT_EMOJIS[0])
  const [color, setColor] = useState(habit?.color ?? HABIT_COLORS[0].key)
  const [confirmingDelete, setConfirmingDelete] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    inputRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
    }
  }, [onClose])

  const valid = name.trim().length > 0

  return (
    <>
      <div
        className="sheet-backdrop fixed inset-0 z-40 bg-black/35"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label={habit ? 'Habit bearbeiten' : 'Neues Habit'}
        className="sheet-panel fixed inset-x-0 bottom-0 z-50 mx-auto max-h-[88dvh] w-full max-w-md overflow-y-auto rounded-t-3xl border border-line bg-surface px-5 pt-3 pb-[max(1.25rem,env(safe-area-inset-bottom))]"
      >
        <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-line" aria-hidden="true" />

        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-lg font-semibold tracking-tight">
            {habit ? 'Habit bearbeiten' : 'Neues Habit'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Schließen"
            className="grid size-11 cursor-pointer place-items-center rounded-full text-ink-soft hover:text-ink"
          >
            <XIcon className="size-5" />
          </button>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault()
            if (valid) onSubmit({ name: name.trim(), emoji, color })
          }}
        >
          <label htmlFor="habit-name" className="mb-1.5 block text-sm font-medium">
            Name
          </label>
          <input
            ref={inputRef}
            id="habit-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="z. B. Wasser trinken"
            maxLength={40}
            autoComplete="off"
            className="h-12 w-full rounded-xl border border-line bg-canvas px-3.5 text-base outline-none placeholder:text-ink-soft/70 focus:border-accent"
          />

          <p className="mt-5 mb-1.5 text-sm font-medium" id="habit-emoji-label">
            Emoji
          </p>
          <div
            role="group"
            aria-labelledby="habit-emoji-label"
            className="grid grid-cols-6 gap-1"
          >
            {HABIT_EMOJIS.map((e) => (
              <button
                key={e}
                type="button"
                onClick={() => setEmoji(e)}
                aria-pressed={emoji === e}
                aria-label={`Emoji ${e}`}
                className={`grid size-11 cursor-pointer place-items-center rounded-xl text-xl transition-colors ${
                  emoji === e ? 'bg-accent-soft' : 'hover:bg-surface-2'
                }`}
              >
                <span aria-hidden="true">{e}</span>
              </button>
            ))}
          </div>

          <p className="mt-5 mb-1.5 text-sm font-medium" id="habit-color-label">
            Farbe
          </p>
          <div role="group" aria-labelledby="habit-color-label" className="flex flex-wrap gap-1.5">
            {HABIT_COLORS.map((c) => (
              <button
                key={c.key}
                type="button"
                onClick={() => setColor(c.key)}
                aria-pressed={color === c.key}
                aria-label={`Farbe ${c.name}`}
                title={c.name}
                className="grid size-11 cursor-pointer place-items-center rounded-xl transition-colors hover:bg-surface-2"
              >
                <span
                  className={`size-7 rounded-full ${
                    color === c.key ? 'ring-2 ring-ink ring-offset-2 ring-offset-surface' : ''
                  }`}
                  style={{ backgroundColor: c.base }}
                />
              </button>
            ))}
          </div>

          <button
            type="submit"
            disabled={!valid}
            className="mt-6 h-12 w-full cursor-pointer rounded-xl bg-ink text-base font-medium text-canvas transition-transform hover:bg-ink/90 active:scale-[0.98] disabled:cursor-default disabled:opacity-40"
          >
            {habit ? 'Speichern' : 'Habit anlegen'}
          </button>
        </form>

        {habit && onDelete && (
          <div className="mt-3 border-t border-line pt-3">
            <button
              type="button"
              onClick={() => {
                if (confirmingDelete) onDelete()
                else setConfirmingDelete(true)
              }}
              onBlur={() => setConfirmingDelete(false)}
              className={`h-11 w-full cursor-pointer rounded-xl text-sm font-medium transition-colors ${
                confirmingDelete ? 'text-danger' : 'text-ink-soft hover:text-danger'
              }`}
            >
              {confirmingDelete ? '-tippen zum Löschen' : 'Habit löschen'}
            </button>
          </div>
        )}
      </div>
    </>
  )
}