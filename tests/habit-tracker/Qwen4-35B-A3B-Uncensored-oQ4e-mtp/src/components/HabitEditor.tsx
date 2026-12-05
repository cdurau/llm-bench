import { useEffect, useRef, useState } from 'react'
import { useStore } from '../store'
import { HABIT_COLORS, HABIT_EMOJIS } from '../lib/colors'
import type { Habit } from '../types'
import { TrashIcon, XIcon } from './icons'

interface Props {
  /** Vorhandenes Habit = Bearbeiten; null = Neues Habit */
  habit: Habit | null
  onClose: () => void
}

export function HabitEditor({ habit, onClose }: Props) {
  const { addHabit, updateHabit, deleteHabit } = useStore()
  const [name, setName] = useState(habit?.name ?? '')
  const [emoji, setEmoji] = useState(habit?.emoji ?? HABIT_EMOJIS[0])
  const [colorId, setColorId] = useState(habit?.colorId ?? HABIT_COLORS[0].id)
  const [confirmDelete, setConfirmDelete] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  const valid = name.trim().length > 0

  const save = () => {
    if (!valid) return
    if (habit) void updateHabit(habit.id, name.trim(), emoji, colorId)
    else void addHabit(name.trim(), emoji, colorId)
    onClose()
  }

  return (
    <div className="fixed inset-0 z-20 flex items-end justify-center sm:items-center">
      <div
        className="overlay-fade absolute inset-0 bg-black/35"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label={habit ? 'Habit bearbeiten' : 'Neues Habit'}
        className="sheet relative max-h-[92dvh] w-full max-w-md overflow-y-auto rounded-t-3xl border border-line bg-surface p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:m-4 sm:rounded-3xl sm:pb-5"
      >
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold tracking-tight">
            {habit ? 'Habit bearbeiten' : 'Neues Habit'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Schließen"
            className="grid h-11 w-11 place-items-center rounded-full text-muted transition-colors hover:bg-canvas hover:text-ink"
          >
            <XIcon className="h-5 w-5" />
          </button>
        </div>

        <form
          className="mt-4"
          onSubmit={(e) => {
            e.preventDefault()
            save()
          }}
        >
          <label htmlFor="habit-name" className="text-sm font-medium">
            Name
          </label>
          <input
            id="habit-name"
            ref={inputRef}
            value={name}
            onChange={(e) => setName(e.target.value)}
            maxLength={40}
            placeholder="Zum Beispiel: Trinken"
            autoComplete="off"
            className="mt-1.5 w-full rounded-xl border border-line bg-canvas px-3.5 py-3 text-[15px] outline-none placeholder:text-muted/70 focus:border-accent"
          />

          <p className="mt-5 text-sm font-medium">Symbol</p>
          <div className="mt-1.5 grid grid-cols-6 gap-1.5" role="group" aria-label="Symbol wählen">
            {HABIT_EMOJIS.map((e) => (
              <button
                key={e}
                type="button"
                onClick={() => setEmoji(e)}
                aria-pressed={emoji === e}
                aria-label={`Symbol ${e}`}
                className={`grid h-11 w-11 place-items-center rounded-xl text-xl transition-colors ${
                  emoji === e ? 'bg-accent-soft ring-2 ring-accent' : 'hover:bg-canvas'
                }`}
              >
                {e}
              </button>
            ))}
          </div>

          <p className="mt-5 text-sm font-medium">Farbe</p>
          <div className="mt-1.5 flex gap-2.5" role="group" aria-label="Farbe wählen">
            {HABIT_COLORS.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setColorId(c.id)}
                aria-pressed={colorId === c.id}
                aria-label={`Farbe ${c.label}`}
                className="grid h-11 w-11 place-items-center rounded-full transition-transform active:scale-95"
              >
                <span
                  className="block h-8 w-8 rounded-full"
                  style={{
                    backgroundColor: c.dot,
                    boxShadow:
                      colorId === c.id
                        ? `0 0 0 2px var(--surface), 0 0 0 4px ${c.dot}`
                        : undefined,
                  }}
                />
              </button>
            ))}
          </div>

          <div className="mt-6 flex gap-2.5">
            <button
              type="submit"
              disabled={!valid}
              className="min-h-[48px] flex-1 rounded-xl bg-accent px-4 text-[15px] font-semibold text-accent-contrast transition-[transform,opacity] hover:opacity-90 active:scale-[0.98] disabled:opacity-40"
            >
              {habit ? 'Speichern' : 'Anlegen'}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="min-h-[48px] rounded-xl border border-line px-4 text-[15px] font-medium text-muted transition-colors hover:text-ink"
            >
              Abbrechen
            </button>
          </div>

          {habit ? (
            <div className="mt-3 border-t border-line pt-3">
              <button
                type="button"
                onClick={() => {
                  if (confirmDelete) {
                    void deleteHabit(habit.id)
                    onClose()
                  } else {
                    setConfirmDelete(true)
                  }
                }}
                className={`flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl text-sm font-medium transition-colors ${
                  confirmDelete ? 'bg-danger/10 text-danger' : 'text-muted hover:text-danger'
                }`}
              >
                <TrashIcon className="h-4 w-4" />
                {confirmDelete ? `„${habit.name}“ wirklich löschen?` : 'Habit löschen'}
              </button>
            </div>
          ) : null}
        </form>
      </div>
    </div>
  )
}