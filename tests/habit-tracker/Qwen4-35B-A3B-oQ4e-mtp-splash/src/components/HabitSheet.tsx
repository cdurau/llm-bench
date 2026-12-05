import { useEffect, useRef, useState } from 'react'
import { HABIT_COLORS } from '../colors'
import type { Habit, HabitColorId } from '../types'
import type { HabitInput } from '../tracker'

const EMOJI_CHOICES = [
  '💧',
  '🏃',
  '📚',
  '🧘',
  '💪',
  '🦷',
  '🎸',
  '✍️',
  '🌱',
  '🧠',
  '🎯',
  '🎧',
]

interface HabitSheetProps {
  open: boolean
  /** null = neues Habit */
  habit: Habit | null
  onClose: () => void
  onSubmit: (input: HabitInput) => void
  onDelete: () => void
}

export default function HabitSheet({
  open,
  habit,
  onClose,
  onSubmit,
  onDelete,
}: HabitSheetProps) {
  const [name, setName] = useState('')
  const [emoji, setEmoji] = useState('🌱')
  const [color, setColor] = useState<HabitColorId>('green')
  const [confirming, setConfirming] = useState(false)
  const nameRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (!open) return
    setName(habit?.name ?? '')
    setEmoji(habit?.emoji ?? '🌱')
    setColor(habit?.color ?? 'green')
    setConfirming(false)
    const frame = requestAnimationFrame(() => nameRef.current?.focus())
    return () => cancelAnimationFrame(frame)
  }, [open, habit])

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = previousOverflow
    }
  }, [open, onClose])

  if (!open) return null

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault()
    const trimmed = name.trim()
    if (!trimmed) return
    onSubmit({ name: trimmed, emoji, color })
  }

  return (
    <div
      className="fixed inset-0 z-50"
      role="dialog"
      aria-modal="true"
      aria-labelledby="habit-sheet-title"
    >
      <div
        className="animate-fade-in absolute inset-0 bg-black/35"
        onClick={onClose}
        aria-hidden
      />
      <div className="absolute inset-x-0 bottom-0 mx-auto w-full max-w-md">
        <div className="card-surface animate-sheet-up rounded-t-3xl px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-3">
          <div
            className="mx-auto mb-4 h-1.5 w-10 rounded-full bg-line"
            aria-hidden
          />
          <h2 id="habit-sheet-title" className="text-lg font-semibold">
            {habit ? 'Habit bearbeiten' : 'Neues Habit'}
          </h2>

          <form onSubmit={handleSubmit} className="mt-4 space-y-5">
            <div>
              <label
                htmlFor="habit-name"
                className="text-xs font-medium uppercase tracking-wider text-muted"
              >
                Name
              </label>
              <input
                id="habit-name"
                ref={nameRef}
                value={name}
                onChange={(event) => setName(event.target.value)}
                maxLength={40}
                placeholder="Zum Beispiel: Morgens dehnen"
                autoComplete="off"
                className="focus-ring mt-1.5 w-full rounded-xl border border-line bg-canvas px-3.5 py-3 text-[15px]"
              />
            </div>

            <fieldset>
              <legend className="text-xs font-medium uppercase tracking-wider text-muted">
                Symbol
              </legend>
              <div className="mt-2 grid grid-cols-6 gap-1.5">
                {EMOJI_CHOICES.map((choice) => (
                  <button
                    key={choice}
                    type="button"
                    onClick={() => setEmoji(choice)}
                    aria-pressed={emoji === choice}
                    aria-label={`Symbol ${choice}`}
                    className={`focus-ring flex h-11 items-center justify-center rounded-lg text-xl transition-colors ${
                      emoji === choice
                        ? 'bg-accent-soft ring-2 ring-accent'
                        : 'hover:bg-canvas'
                    }`}
                  >
                    <span aria-hidden>{choice}</span>
                  </button>
                ))}
              </div>
            </fieldset>

            <fieldset>
              <legend className="text-xs font-medium uppercase tracking-wider text-muted">
                Farbe
              </legend>
              <div className="mt-2 flex gap-2.5">
                {HABIT_COLORS.map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setColor(option.id)}
                    aria-pressed={color === option.id}
                    aria-label={`Farbe ${option.label}`}
                    className={`focus-ring h-9 w-9 rounded-full transition-transform ${
                      color === option.id
                        ? 'scale-110 ring-2 ring-accent ring-offset-2 ring-offset-card'
                        : ''
                    }`}
                    style={{ backgroundColor: option.base }}
                  />
                ))}
              </div>
            </fieldset>

            {confirming && habit && (
              <div className="rounded-xl border border-line bg-canvas p-3 text-sm">
                <p>
                  Habit „{habit.name}“ wirklich löschen? Die Series zu diesem
                  Habit gehen dabei verloren.
                </p>
                <div className="mt-3 flex gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setConfirming(false)
                      onDelete()
                    }}
                    className="focus-ring rounded-lg bg-danger px-3 py-2 text-sm font-semibold text-white"
                  >
                    Ja, löschen
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirming(false)}
                    className="focus-ring rounded-lg px-3 py-2 text-sm font-medium text-muted hover:text-ink"
                  >
                    Behalten
                  </button>
                </div>
              </div>
            )}

            <div className="flex items-center gap-2">
              {habit && !confirming && (
                <button
                  type="button"
                  onClick={() => setConfirming(true)}
                  className="focus-ring rounded-xl px-3 py-3 text-sm font-medium text-danger transition-colors hover:bg-canvas"
                >
                  Löschen
                </button>
              )}
              <div className="flex-1" />
              <button
                type="button"
                onClick={onClose}
                className="focus-ring rounded-xl px-4 py-3 text-sm font-medium text-muted transition-colors hover:text-ink"
              >
                Abbrechen
              </button>
              <button
                type="submit"
                disabled={!name.trim()}
                className="focus-ring rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-accent-ink transition-transform active:scale-[0.98] disabled:opacity-40"
              >
                Speichern
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
