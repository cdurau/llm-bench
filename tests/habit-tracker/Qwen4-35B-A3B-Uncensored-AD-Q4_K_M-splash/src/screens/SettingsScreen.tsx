import type { CSSProperties } from 'react'
import type { RhythmApi } from '../hooks/useRhythm'
import type { ThemeMode } from '../lib/types'

const THEME_OPTIONS: { id: ThemeMode; label: string }[] = [
  { id: 'system', label: 'System' },
  { id: 'light', label: 'Hell' },
  { id: 'dark', label: 'Dunkel' },
]

export function SettingsScreen({ rhythm }: { rhythm: RhythmApi }) {
  return (
    <div className="pt-10">
      <header className="rise">
        <p className="text-xs font-semibold tracking-[0.16em] text-ink-soft uppercase">
          Einstellungen
        </p>
        <h1 className="mt-2 font-serif text-3xl tracking-tight">Mehr</h1>
      </header>

      <section className="card rise mt-6 p-5" aria-label="Darstellung" style={{ '--index': 1 } as CSSProperties}>
        <h2 className="font-medium tracking-tight">Darstellung</h2>
        <p className="mt-0.5 text-sm text-ink-soft">
          System folgt deinem Gerät, die Auswahl wird gespeichert.
        </p>
        <div
          className="mt-4 grid grid-cols-3 gap-1 rounded-xl border border-line bg-canvas p-1"
          role="group"
          aria-label="Design wählen"
        >
          {THEME_OPTIONS.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              onClick={() => rhythm.setTheme(id)}
              aria-pressed={rhythm.theme === id}
              className={`h-11 cursor-pointer rounded-lg text-sm font-medium transition-colors ${
                rhythm.theme === id
                  ? 'bg-surface text-ink shadow-sm'
                  : 'text-ink-soft hover:text-ink'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </section>

      <section
        className="card rise mt-4 divide-y divide-line px-5"
        aria-label="Deine Daten"
        style={{ '--index': 2 } as CSSProperties}
      >
        <h2 className="py-4 font-medium tracking-tight">Deine Daten</h2>
        <div className="flex items-center justify-between border-t border-line py-3.5 text-sm">
          <span className="text-ink-soft">Habits</span>
          <span className="font-medium">{rhythm.habits.length}</span>
        </div>
        <div className="flex items-center justify-between border-t border-line py-3.5 text-sm">
          <span className="text-ink-soft">Erledigte Einträge</span>
          <span className="font-medium">{rhythm.completionCount}</span>
        </div>
        <div className="flex items-center justify-between border-t border-line py-3.5 text-sm">
          <span className="text-ink-soft">Stimmungstage</span>
          <span className="font-medium">{rhythm.moodDayCount}</span>
        </div>
        <p className="border-t border-line py-3.5 text-xs text-ink-soft">
          Alles bleibt lokal auf diesem Gerät – auch offline.
        </p>
      </section>

      <section
        className="card rise mt-4 flex items-center gap-3.5 p-5"
        aria-label="Über Rhythm"
        style={{ '--index': 3 } as CSSProperties}
      >
        <div className="grid size-11 shrink-0 place-items-center rounded-xl bg-accent-soft">
          <svg viewBox="0 0 100 100" className="size-6 text-accent" fill="none" aria-hidden="true">
            <polyline
              points="14,55 30,55 40,34 52,74 62,44 70,55 86,55"
              stroke="currentColor"
              strokeWidth={9}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <div>
          <p className="font-medium tracking-tight">Rhythm</p>
          <p className="text-sm text-ink-soft">
            Version 1.0.0 · Habits & Stimmung, ohne Konto.
          </p>
        </div>
      </section>
    </div>
  )
}