import { useState, type CSSProperties } from 'react'
import type { RhythmApi } from '../hooks/useRhythm'
import { MOODS } from '../lib/palette'

interface MoodCardProps {
  rhythm: RhythmApi
}

export function MoodCard({ rhythm }: MoodCardProps) {
  const entry = rhythm.moods[rhythm.today]
  const selected = entry && entry.value >= 1 ? entry.value : 0
  const [note, setNote] = useState(entry?.note ?? '')

  return (
    <section
      className="card rise p-5"
      style={{ '--index': rhythm.habits.length } as CSSProperties}
      aria-label="Stimmung"
    >
      <h2 className="font-medium tracking-tight">Stimmung</h2>
      <p className="mt-0.5 text-sm text-ink-soft">Wie ist dein Tag bisher?</p>

      <div className="mt-4 flex justify-between gap-1" role="group" aria-label="Stimmung von 1 bis 5 wählen">
        {MOODS.map((m) => (
          <button
            key={m.value}
            type="button"
            onClick={() => void rhythm.saveMood(m.value)}
            aria-pressed={selected === m.value}
            aria-label={m.label}
            title={m.label}
            className={`grid h-12 flex-1 cursor-pointer place-items-center rounded-2xl border text-2xl transition-all ${
              selected === m.value
                ? 'scale-105 border-accent bg-accent-soft'
                : 'border-line hover:border-ink-soft/40'
            }`}
          >
            <span aria-hidden="true">{m.emoji}</span>
          </button>
        ))}
      </div>

      {selected > 0 && (
        <p className="mt-2.5 text-center text-sm text-ink-soft">{MOODS[selected - 1].label}</p>
      )}

      <label htmlFor="mood-note" className="sr-only">
        Notiz zur Stimmung (optional)
      </label>
      <input
        id="mood-note"
        type="text"
        value={note}
        onChange={(e) => setNote(e.target.value)}
        onBlur={() => void rhythm.saveMoodNote(note.trim())}
        onKeyDown={(e) => {
          if (e.key === 'Enter') e.currentTarget.blur()
        }}
        placeholder="Notiz (optional)"
        maxLength={120}
        autoComplete="off"
        className="mt-3 h-11 w-full rounded-xl border border-line bg-canvas px-3.5 text-sm outline-none placeholder:text-ink-soft/70 focus:border-accent"
      />
    </section>
  )
}