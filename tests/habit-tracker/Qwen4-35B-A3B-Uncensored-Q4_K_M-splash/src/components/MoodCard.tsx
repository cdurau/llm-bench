import { useEffect, useState } from 'react'
import type { MoodEntry } from '../lib/db'

const MOODS = [
  { level: 1, emoji: '😞', label: 'Sehr schlecht' },
  { level: 2, emoji: '🙁', label: 'Eher schlecht' },
  { level: 3, emoji: '😐', label: 'Geht so' },
  { level: 4, emoji: '🙂', label: 'Gut' },
  { level: 5, emoji: '😄', label: 'Sehr gut' },
]

export default function MoodCard({
  mood,
  onMood,
}: {
  mood: MoodEntry | null
  onMood: (level: number, note: string) => void
}) {
  const [level, setLevel] = useState(mood?.level ?? 0)
  const [note, setNote] = useState(mood?.note ?? '')

  useEffect(() => {
    setLevel(mood?.level ?? 0)
    setNote(mood?.note ?? '')
  }, [mood])

  function select(next: number) {
    setLevel(next)
    onMood(next, note)
  }

  return (
    <section
      aria-label="Stimmung"
      className="fade-up rounded-2xl border border-line bg-card p-4 shadow-[0_1px_3px_rgba(0,0,0,0.03)]"
    >
      <h2 className="text-[15px] font-semibold">Wie geht es dir heute?</h2>
      <div className="mt-3 flex justify-between gap-2" role="radiogroup" aria-label="Stimmung wählen">
        {MOODS.map((m) => {
          const active = level === m.level
          return (
            <button
              key={m.level}
              type="button"
              role="radio"
              aria-checked={active}
              aria-label={m.label}
              onClick={() => select(m.level)}
              className={`flex min-h-11 min-w-11 flex-1 cursor-pointer items-center justify-center rounded-xl text-2xl transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                active ? 'bg-accent-soft ring-2 ring-accent' : 'hover:bg-bg'
              }`}
            >
              <span aria-hidden>{m.emoji}</span>
            </button>
          )
        })}
      </div>
      {level > 0 && (
        <input
          value={note}
          onChange={(e) => setNote(e.target.value)}
          onBlur={() => onMood(level, note)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') onMood(level, note)
          }}
          placeholder="Kurze Notiz (optional)"
          maxLength={120}
          aria-label="Notiz zur Stimmung"
          className="mt-3 min-h-11 w-full rounded-xl border border-line bg-bg px-4 text-sm text-ink placeholder:text-muted focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-accent"
        />
      )}
    </section>
  )
}
