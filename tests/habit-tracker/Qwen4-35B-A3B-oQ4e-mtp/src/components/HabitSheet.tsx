import { useEffect, useState } from 'react'
import type { Habit } from '../types'
import { HABIT_COLORS, HABIT_EMOJIS } from '../lib/colors'

interface Props {
  open: boolean
  /** Vorhandenes Habit zum Bearbeiten, sonst null (neu anlegen). */
  habit: Habit | null
  onClose: () => void
  onSave: (data: { name: string; emoji: string; color: string }) => void
  onDelete?: () => void
}

export default function HabitSheet({ open, habit, onClose, onSave, onDelete }: Props) {
  const [name, setName] = useState('')
  const [emoji, setEmoji] = useState(HABIT_EMOJIS[0])
  const [color, setColor] = useState(HABIT_COLORS[0].id)
  const [confirmDelete, setConfirmDelete] = useState(false)

  useEffect(() => {
    if (open) {
      setName(habit?.name ?? '')
      setEmoji(habit?.emoji ?? HABIT_EMOJIS[0])
      setColor(habit?.color ?? HABIT_COLORS[0].id)
      setConfirmDelete(false)
    }
  }, [open, habit])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  if (!open) return null

  const valid = name.trim().length > 0

  return (
    <div
      className="fixed inset-0 z-30 flex items-end justify-center bg-black/30 backdrop-blur-[2px] dark:bg-black/50"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={habit ? 'Habit bearbeiten' : 'Neues Habit'}
        className="rise w-full max-w-md rounded-t-2xl border-t border-line bg-canvas p-5 pb-8 dark:border-night-line dark:bg-night-canvas"
        style={{ paddingBottom: 'max(2rem, env(safe-area-inset-bottom))' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-line dark:bg-night-line" aria-hidden="true" />
        <h2 className="text-lg font-semibold tracking-tight text-ink-strong dark:text-night-ink">
          {habit ? 'Habit bearbeiten' : 'Neues Habit'}
        </h2>

        <form
          onSubmit={(e) => {
            e.preventDefault()
            if (!valid) return
            onSave({ name, emoji, color })
          }}
          className="mt-4 space-y-5"
        >
          <div>
            <label htmlFor="habit-name" className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-muted dark:text-night-muted">
              Name
            </label>
            <input
              id="habit-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Zum Beispiel: Trinken"
              autoComplete="off"
              className="min-h-11 w-full rounded-lg border border-line bg-surface px-3.5 text-[15px] text-ink-strong placeholder:text-muted/70 focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent dark:border-night-line dark:bg-night-surface dark:text-night-ink dark:placeholder:text-night-muted/70"
            />
          </div>

          <fieldset>
            <legend className="mb-1.5 text-xs font-medium uppercase tracking-wider text-muted dark:text-night-muted">
              Symbol
            </legend>
            <div className="grid grid-cols-6 gap-2">
              {HABIT_EMOJIS.map((e) => (
                <button
                  key={e}
                  type="button"
                  onClick={() => setEmoji(e)}
                  aria-pressed={emoji === e}
                  aria-label={`Symbol ${e}`}
                  className={`flex size-11 items-center justify-center rounded-lg text-xl transition-all ${
                    emoji === e
                      ? 'bg-accent-soft ring-2 ring-accent dark:bg-[#26312a] dark:ring-[#7fb083]'
                      : 'bg-surface hover:bg-canvas dark:bg-night-surface dark:hover:bg-night-canvas'
                  }`}
                >
                  <span aria-hidden="true">{e}</span>
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend className="mb-1.5 text-xs font-medium uppercase tracking-wider text-muted dark:text-night-muted">
              Farbe
            </legend>
            <div className="flex flex-wrap gap-2.5">
              {HABIT_COLORS.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setColor(c.id)}
                  aria-pressed={color === c.id}
                  aria-label={`Farbe ${c.label}`}
                  className={`flex size-11 items-center justify-center rounded-lg transition-all ${
                    color === c.id ? 'ring-2 ring-offset-2 ring-ink-strong dark:ring-night-ink dark:ring-offset-night-canvas' : ''
                  } ${c.chip}`}
                >
                  <span className="size-4 rounded-full" style={{ backgroundColor: c.dot }} aria-hidden="true" />
                </button>
              ))}
            </div>
          </fieldset>

          <div className="flex gap-2.5 pt-1">
            {habit && onDelete && (
              <button
                type="button"
                onClick={() => {
                  if (confirmDelete) {
                    onDelete()
                  } else {
                    setConfirmDelete(true)
                  }
                }}
                onBlur={() => setConfirmDelete(false)}
                className={`min-h-11 rounded-md px-4 text-sm font-medium transition-colors ${
                  confirmDelete
                    ? 'bg-[#9f2f2d] text-white'
                    : 'text-[#9f2f2d] hover:bg-[#fdebec] dark:text-[#e0a49f] dark:hover:bg-[#3a2726]'
                }`}
              >
                {confirmDelete ? 'Wirklich löschen?' : 'Löschen'}
              </button>
            )}
            <div className="flex flex-1 gap-2.5">
              <button
                type="button"
                onClick={onClose}
                className="min-h-11 flex-1 rounded-md border border-line bg-surface text-sm font-medium text-ink-strong transition-transform active:scale-[0.98] dark:border-night-line dark:bg-night-surface dark:text-night-ink"
              >
                Abbrechen
              </button>
              <button
                type="submit"
                disabled={!valid}
                className="min-h-11 flex-1 rounded-md bg-ink-strong text-sm font-medium text-white transition-transform active:scale-[0.98] disabled:opacity-40 dark:bg-night-ink dark:text-night-canvas"
              >
                Speichern
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  )
}
