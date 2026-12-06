import { useEffect, useRef, useState } from 'react'
import type { Habit } from '../lib/db'
import { HABIT_COLORS } from '../lib/colors'

const EMOJIS = [
  '✨',
  '💧',
  '🏃',
  '📚',
  '🧘',
  '🪥',
  '🛏️',
  '💊',
  '🌿',
  '✍️',
  '🎸',
  '🧠',
  '🍎',
  '🚶',
  '🌅',
  '🧹',
  '🎯',
]

export default function HabitEditor({
  habit,
  onSave,
  onDelete,
  onClose,
}: {
  habit: Habit | null
  onSave: (draft: { id?: string; name: string; emoji: string; color: string }) => void
  onDelete: (id: string) => void
  onClose: () => void
}) {
  const [name, setName] = useState(habit?.name ?? '')
  const [emoji, setEmoji] = useState(habit?.emoji ?? '✨')
  const [color, setColor] = useState(habit?.color ?? 'gruen')
  const [confirmDelete, setConfirmDelete] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    inputRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  const valid = name.trim().length > 0

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={habit ? 'Habit bearbeiten' : 'Habit anlegen'}
        className="fade-up mx-auto w-full max-w-[430px] rounded-t-3xl border border-line bg-card p-6 pb-[max(1.5rem,env(safe-area-inset-bottom))]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-xl font-semibold tracking-tight">
            {habit ? 'Habit bearbeiten' : 'Neues Habit'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Schließen"
            className="flex size-11 cursor-pointer items-center justify-center rounded-full text-muted transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden
            >
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        <label className="mb-1 block text-sm font-medium" htmlFor="habit-name">
          Name
        </label>
        <input
          id="habit-name"
          ref={inputRef}
          value={name}
          onChange={(e) => setName(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && valid) onSave({ id: habit?.id, name, emoji, color })
          }}
          placeholder="Zum Beispiel: Glas Wasser"
          maxLength={40}
          className="mb-5 min-h-11 w-full rounded-xl border border-line bg-bg px-4 text-[15px] text-ink placeholder:text-muted focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-accent"
        />

        <p className="mb-2 text-sm font-medium">Symbol</p>
        <div className="mb-5 grid grid-cols-8 gap-2" role="radiogroup" aria-label="Symbol wählen">
          {EMOJIS.map((e) => (
            <button
              key={e}
              type="button"
              role="radio"
              aria-checked={emoji === e}
              onClick={() => setEmoji(e)}
              className={`flex size-10 cursor-pointer items-center justify-center rounded-xl text-xl transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                emoji === e ? 'bg-accent-soft ring-2 ring-accent' : 'hover:bg-bg'
              }`}
            >
              {e}
            </button>
          ))}
        </div>

        <p className="mb-2 text-sm font-medium">Farbe</p>
        <div className="mb-6 flex flex-wrap gap-2" role="radiogroup" aria-label="Farbe wählen">
          {HABIT_COLORS.map((c) => (
            <button
              key={c.key}
              type="button"
              role="radio"
              aria-checked={color === c.key}
              aria-label={c.key}
              onClick={() => setColor(c.key)}
              className={`flex size-10 cursor-pointer items-center justify-center rounded-xl transition-transform focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                color === c.key ? 'ring-2 ring-accent ring-offset-2 ring-offset-card' : ''
              }`}
              style={{ background: c.bg }}
            >
              <span
                aria-hidden
                className="size-4 rounded-full"
                style={{ background: c.fill }}
              />
            </button>
          ))}
        </div>

        <div className="flex gap-3">
          {habit &&
            (confirmDelete ? (
              <button
                type="button"
                onClick={() => onDelete(habit.id)}
                className="min-h-11 flex-1 cursor-pointer rounded-lg border border-line px-4 text-sm font-semibold text-[#9f2f2d] transition-colors hover:bg-[#fdebec] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                Wirklich löschen?
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmDelete(true)}
                className="min-h-11 cursor-pointer rounded-lg border border-line px-4 text-sm font-semibold text-muted transition-colors hover:text-[#9f2f2d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                Löschen
              </button>
            ))}
          <button
            type="button"
            disabled={!valid}
            onClick={() => onSave({ id: habit?.id, name, emoji, color })}
            className="min-h-11 flex-1 cursor-pointer rounded-lg bg-ink px-4 text-sm font-semibold text-bg transition-all hover:bg-[#333] active:scale-[0.98] disabled:cursor-default disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            {habit ? 'Speichern' : 'Anlegen'}
          </button>
        </div>
      </div>
    </div>
  )
}
