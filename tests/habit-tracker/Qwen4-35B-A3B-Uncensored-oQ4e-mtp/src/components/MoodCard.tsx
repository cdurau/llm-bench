import { useState } from 'react'
import { useStore } from '../store'
import { MOODS, moodByValue } from '../lib/colors'

export function MoodCard() {
  const { moods, setMood, today } = useStore()
  const entry = moods[today]
  const [note, setNote] = useState(entry?.note ?? '')

  const selected = entry?.value ?? null

  return (
    <section
      aria-label="Heutige Stimmung"
      className="rounded-2xl border border-line bg-surface p-4 shadow-[0_1px_2px_rgba(0,0,0,0.04)]"
    >
      <div className="flex items-baseline justify-between gap-3">
        <h2 className="text-[15px] font-semibold">Wie geht's dir heute?</h2>
        {selected ? (
          <span className="text-xs font-medium text-accent">
            {moodByValue(selected).label}
          </span>
        ) : null}
      </div>
      <div className="mt-3 flex justify-between gap-1" role="group" aria-label="Stimmung wählen">
        {MOODS.map((m) => (
          <button
            key={m.value}
            type="button"
            onClick={() => void setMood(m.value, note)}
            aria-pressed={selected === m.value}
            aria-label={`Stimmung ${m.value} von 5: ${m.label}`}
            className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl text-[26px] transition-colors ${
              selected === m.value ? 'bg-accent-soft ring-2 ring-accent' : 'hover:bg-canvas'
            }`}
          >
            {m.emoji}
          </button>
        ))}
      </div>
      {selected ? (
        <input
          value={note}
          onChange={(e) => setNote(e.target.value)}
          onBlur={() => void setMood(selected, note)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              void setMood(selected, note)
              e.currentTarget.blur()
            }
          }}
          maxLength={120}
          placeholder="Kurze Notiz (optional)"
          aria-label="Notiz zur Stimmung"
          className="mt-3 w-full rounded-xl border border-line bg-canvas px-3.5 py-2.5 text-sm outline-none placeholder:text-muted/70 focus:border-accent"
        />
      ) : null}
    </section>
  )
}