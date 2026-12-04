import { useState } from 'react'
import { useStore } from '../state/store'
import { MOODS, moodByValue } from '../lib/colors'

/** Stimmungs-Erfassung für heute: einmal pro Tag wählen, optional notieren. */
export default function MoodSection() {
  const { moods, today, saveMood } = useStore()
  const entry = moods.get(today)
  const [picking, setPicking] = useState(false)
  const [draft, setDraft] = useState<number | null>(null)
  const [note, setNote] = useState('')

  if (entry && !picking) {
    const mood = moodByValue(entry.value)
    return (
      <section
        aria-label="Heutige Stimmung"
        className="rise flex items-center gap-3 rounded-xl border border-line bg-surface p-4 dark:border-night-line dark:bg-night-surface"
      >
        <span className="text-3xl" aria-hidden="true">
          {mood.emoji}
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-[15px] font-medium text-ink-strong dark:text-night-ink">
            Stimmung: {mood.label}
          </p>
          {entry.note && (
            <p className="truncate text-sm text-muted dark:text-night-muted">{entry.note}</p>
          )}
        </div>
        <button
          type="button"
          onClick={() => {
            setDraft(entry.value)
            setNote(entry.note ?? '')
            setPicking(true)
          }}
          className="min-h-11 rounded-md px-3 text-sm font-medium text-accent transition-colors hover:bg-accent-soft dark:text-[#a4c6a5] dark:hover:bg-[#26312a]"
        >
          Ändern
        </button>
      </section>
    )
  }

  const submit = () => {
    if (draft === null) return
    saveMood(today, { value: draft, note: note.trim() || undefined })
    setPicking(false)
    setDraft(null)
  }

  return (
    <section
      aria-label="Stimmung für heute"
      className="rise rounded-xl border border-line bg-surface p-4 dark:border-night-line dark:bg-night-surface"
    >
      <p className="text-[15px] font-medium text-ink-strong dark:text-night-ink">
        Wie geht’s dir heute?
      </p>
      <div
        className="mt-3 flex justify-between gap-1"
        role="radiogroup"
        aria-label="Stimmung von 1 bis 5"
      >
        {MOODS.map((m) => {
          const selected = draft === m.value
          return (
            <button
              key={m.value}
              type="button"
              role="radio"
              aria-checked={selected}
              aria-label={`${m.label} (Stimmung ${m.value} von 5)`}
              onClick={() => setDraft(m.value)}
              className={`flex size-12 flex-col items-center justify-center rounded-lg text-2xl transition-all active:scale-95 ${
                selected
                  ? 'bg-accent-soft ring-2 ring-accent dark:bg-[#26312a] dark:ring-[#7fb083]'
                  : 'hover:bg-canvas dark:hover:bg-night-canvas'
              }`}
            >
              <span aria-hidden="true">{m.emoji}</span>
            </button>
          )
        })}
      </div>
      <div className="mt-3 flex gap-2.5">
        <label className="min-w-0 flex-1">
          <span className="sr-only">Notiz zur Stimmung (optional)</span>
          <input
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Kurze Notiz (optional)"
            maxLength={120}
            autoComplete="off"
            className="min-h-11 w-full rounded-lg border border-line bg-canvas px-3.5 text-sm text-ink-strong placeholder:text-muted/70 focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent dark:border-night-line dark:bg-night-canvas dark:text-night-ink dark:placeholder:text-night-muted/70"
          />
        </label>
        <button
          type="button"
          onClick={submit}
          disabled={draft === null}
          className="min-h-11 shrink-0 rounded-md bg-ink-strong px-4 text-sm font-medium text-white transition-transform active:scale-[0.98] disabled:opacity-40 dark:bg-night-ink dark:text-night-canvas"
        >
          {draft !== null ? 'Speichern' : 'Wählen'}
        </button>
      </div>
      {picking && entry && (
        <button
          type="button"
          onClick={() => {
            setPicking(false)
            setDraft(null)
          }}
          className="mt-2 min-h-11 text-xs font-medium text-muted underline-offset-4 hover:underline dark:text-night-muted"
        >
          Abbrechen
        </button>
      )}
    </section>
  )
}
