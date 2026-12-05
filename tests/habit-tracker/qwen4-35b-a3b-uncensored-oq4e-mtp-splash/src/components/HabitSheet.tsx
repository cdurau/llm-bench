import { useEffect, useRef, useState } from 'react'
import type { Habit } from '../types'
import { EMOJI_OPTIONS, HABIT_COLORS } from '../palette'
import { CloseIcon, TrashIcon } from './icons'

export function HabitSheet({
  habit,
  onSave,
  onDelete,
  onClose,
}: {
  habit: Habit | null
  onSave: (name: string, emoji: string, color: string) => Promise<void>
  onDelete?: () => Promise<void>
  onClose: () => void
}) {
  const [name, setName] = useState(habit?.name ?? '')
  const [emoji, setEmoji] = useState(habit?.emoji ?? EMOJI_OPTIONS[0])
  const [color, setColor] = useState(habit?.color ?? HABIT_COLORS[0].id)
  const [busy, setBusy] = useState(false)
  const nameRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    nameRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  const submit = async () => {
    const trimmed = name.trim()
    if (!trimmed || busy) return
    setBusy(true)
    await onSave(trimmed, emoji, color)
    setBusy(false)
    onClose()
  }

  const remove = async () => {
    if (!onDelete || busy) return
    setBusy(true)
    await onDelete()
    setBusy(false)
    onClose()
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/25 sm:items-center"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={habit ? 'Habit bearbeiten' : 'Neues Habit'}
        className="max-h-[92dvh] w-full max-w-md overflow-y-auto rounded-t-3xl border border-line bg-surface p-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-lg font-semibold tracking-tight">
            {habit ? 'Habit bearbeiten' : 'Neues Habit'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Schließen"
            className="flex h-11 w-11 items-center justify-center rounded-full text-ink-soft hover:text-ink"
          >
            <CloseIcon className="h-5 w-5" />
          </button>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault()
            void submit()
          }}
        >
          <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-ink-soft">
            Name
          </label>
          <input
            ref={nameRef}
            value={name}
            onChange={(e) => setName(e.target.value)}
            maxLength={40}
            placeholder="z. B. Wasser trinken"
            className="mb-5 w-full rounded-xl border border-line bg-canvas px-4 py-3 text-[15px] text-ink placeholder:text-ink-soft"
          />

          <p className="mb-1.5 text-xs font-medium uppercase tracking-wider text-ink-soft">Emoji</p>
          <div className="mb-5 grid grid-cols-6 gap-1.5" role="radiogroup" aria-label="Emoji wählen">
            {EMOJI_OPTIONS.map((e) => (
              <button
                key={e}
                type="button"
                role="radio"
                aria-checked={emoji === e}
                onClick={() => setEmoji(e)}
                className={`flex h-11 w-11 items-center justify-center rounded-lg text-lg transition-colors ${
                  emoji === e ? 'bg-accent-soft ring-2 ring-accent' : 'bg-canvas hover:bg-accent-soft/60'
                }`}
              >
                {e}
              </button>
            ))}
          </div>

          <p className="mb-1.5 text-xs font-medium uppercase tracking-wider text-ink-soft">Farbe</p>
          <div className="mb-6 flex gap-3" role="radiogroup" aria-label="Farbe wählen">
            {HABIT_COLORS.map((c) => (
              <button
                key={c.id}
                type="button"
                role="radio"
                aria-checked={color === c.id}
                aria-label={c.label}
                onClick={() => setColor(c.id)}
                className="h-11 w-11 shrink-0 rounded-full transition-transform active:scale-95"
                style={{
                  backgroundColor: c.hex,
                  outline: color === c.id ? `2px solid ${c.hex}` : '2px solid transparent',
                  outlineOffset: 2,
                }}
              />
            ))}
          </div>

          <div className="flex gap-3">
            {habit ? (
              <button
                type="button"
                onClick={() => void remove()}
                className="flex h-12 items-center gap-2 rounded-xl border border-line px-4 text-sm font-medium text-danger transition-colors hover:bg-danger-soft"
              >
                <TrashIcon className="h-4 w-4" />
                Löschen
              </button>
            ) : null}
            <button
              type="submit"
              disabled={!name.trim() || busy}
              className="h-12 flex-1 rounded-xl bg-ink text-sm font-semibold text-canvas transition-transform active:scale-[0.98] disabled:opacity-40"
            >
              Speichern
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}