import { useState } from 'react'
import { getTheme, setTheme, type ThemeMode } from '../lib/theme'

const MODES: { mode: ThemeMode; label: string }[] = [
  { mode: 'system', label: 'System' },
  { mode: 'light', label: 'Hell' },
  { mode: 'dark', label: 'Dunkel' },
]

export default function SettingsScreen() {
  const [mode, setMode] = useState<ThemeMode>(getTheme())

  function choose(next: ThemeMode) {
    setMode(next)
    setTheme(next)
  }

  return (
    <div className="space-y-5">
      <header className="fade-up">
        <p className="text-sm font-medium text-muted">App</p>
        <h1 className="mt-1 text-3xl font-semibold tracking-tight">Einstellungen</h1>
      </header>

      <section
        aria-label="Darstellung"
        className="fade-up rounded-2xl border border-line bg-card p-4 shadow-[0_1px_3px_rgba(0,0,0,0.03)]"
      >
        <h2 className="text-[15px] font-semibold">Darstellung</h2>
        <p className="mt-0.5 text-sm text-muted">
          „System“ folgt deiner Geräteeinstellung.
        </p>
        <div
          className="mt-3 grid grid-cols-3 gap-1 rounded-xl border border-line bg-bg p-1"
          role="radiogroup"
          aria-label="Design wechseln"
        >
          {MODES.map((m) => {
            const active = mode === m.mode
            return (
              <button
                key={m.mode}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => choose(m.mode)}
                className={`min-h-11 cursor-pointer rounded-lg text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                  active ? 'bg-card text-ink shadow-[0_1px_2px_rgba(0,0,0,0.06)]' : 'text-muted'
                }`}
              >
                {m.label}
              </button>
            )
          })}
        </div>
      </section>

      <section
        aria-label="Über Rhythm"
        className="fade-up rounded-2xl border border-line bg-card p-4 text-sm leading-relaxed text-muted shadow-[0_1px_3px_rgba(0,0,0,0.03)]"
      >
        <h2 className="text-[15px] font-semibold text-ink">Über Rhythm</h2>
        <p className="mt-1">
          Habits abhaken, Stimmung festhalten, Serien sehen. Alle Daten bleiben lokal auf deinem
          Gerät – auch offline.
        </p>
        <p className="mt-2 text-xs">Rhythm 1.0.0</p>
      </section>
    </div>
  )
}
