import { useState } from 'react'
import type { Mood } from '../types'
import { MOOD_OPTIONS } from '../palette'

export function MoodCard({ mood, onSet }: { mood: Mood | undefined; onSet: (v: 1 | 2 | 3 | 4 | 5, note?: string) => Promise<void> }) {
  const [note, setNote] = useState(mood?.note ?? '')
  const [savedNote, setSavedNote] = useState(mood?.note ?? '')

  const pick = async (value: 1 | 2 | 3 | 4 | 5) => {
    const trimmed = note.trim()
    setSavedNote(trimmed)
    await onSet(value, trimmed || undefined)
  }

  const saveNote = async () => {
    const trimmed = note.trim()
    setSavedNote(trimmed)
    if (mood) await onSet(mood.value, trimmed || undefined)
  }

  const active = mood ? MOOD_OPTIONS.find((o) => o.value === mood.value) : undefined

  return (
    <section
      className="animate-rise rounded-2xl border border-line bg-surface p-5 shadow-[0_1px_2px_rgba(0,0,0,0.03)]"
      aria-label="Stimmung heute"
    >
      <div className="mb-3 flex items-baseline justify-between">
        <h2 className="text-[15px] font-semibold tracking-tight">Wie geht's dir heute?</h2>
        {active ? (
          <span className="rounded-full bg-accent-soft px-2.5 py-0.5 text-[11px] font-medium uppercase tracking-wider text-accent-ink">
            {active.label}
          </span>
        ) : null}
      </div>

      <div className="flex justify-between gap-2" role="radiogroup" aria-label="Stimmung wählen">
        {MOOD_OPTIONS.map((o) => {
          const selected = mood?.value === o.value
          return (
            <button
              key={o.value}
              type="button"
              role="radio"
              aria-checked={selected}
              aria-label={o.label}
              onClick={() => void pick(o.value)}
              className={`flex h-12 w-12 items-center justify-center rounded-xl text-2xl transition-all ${
                selected
                  ? 'bg-accent-soft ring-2 ring-accent'
                  : 'bg-canvas hover:bg-accent-soft/60'
              }`}
            >
              <span aria-hidden>{o.emoji}</span>
            </button>
          )
        })}
      </div>

      <div className="mt-4 flex gap-2">
        <input
          value={note}
          onChange={(e) => setNote(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') void saveNote()
          }}
          maxLength={80}
          placeholder="Kurznotiz (optional)"
          aria-label="Notiz zur Stimmung"
          className="min-w-0 flex-1 rounded-xl border border-line bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-soft"
        />
        <button
          type="button"
          onClick={() => void saveNote()}
          disabled={note === savedNote}
          className="shrink-0 rounded-xl bg-ink px-4 py-2.5 text-sm font-semibold text-canvas transition-transform active:scale-[0.98] disabled:opacity-40"
        >
          Sichern
        </button>
      </div>
    </section>
  )
}