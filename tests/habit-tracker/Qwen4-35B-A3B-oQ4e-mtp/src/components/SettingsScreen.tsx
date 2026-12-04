import { useStore } from '../state/store'
import type { ThemeMode } from '../types'

const THEMES: { id: ThemeMode; label: string }[] = [
  { id: 'system', label: 'System' },
  { id: 'light', label: 'Hell' },
  { id: 'dark', label: 'Dunkel' },
]

export default function SettingsScreen() {
  const { theme, setTheme, habits, ready } = useStore()

  return (
    <div className="space-y-4">
      <header className="rise">
        <p className="text-xs font-medium uppercase tracking-[0.08em] text-muted dark:text-night-muted">
          App
        </p>
        <h1 className="mt-1 font-serif text-3xl tracking-tight text-ink-strong dark:text-night-ink">
          Einstellungen
        </h1>
      </header>

      <section
        aria-label="Darstellung"
        className="rise rounded-xl border border-line bg-surface p-4 dark:border-night-line dark:bg-night-surface"
      >
        <h2 className="text-sm font-semibold text-ink-strong dark:text-night-ink">Darstellung</h2>
        <p className="mt-0.5 text-xs text-muted dark:text-night-muted">
          „System“ folgt deiner Geräteeinstellung.
        </p>
        <div
          className="mt-3 grid grid-cols-3 gap-1 rounded-lg bg-canvas p-1 dark:bg-night-canvas"
          role="radiogroup"
          aria-label="Designmodus"
        >
          {THEMES.map((t) => {
            const active = theme === t.id
            return (
              <button
                key={t.id}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => setTheme(t.id)}
                className={`min-h-11 rounded-md text-sm font-medium transition-colors ${
                  active
                    ? 'bg-surface text-ink-strong shadow-[0_1px_4px_rgba(0,0,0,0.06)] dark:bg-night-surface dark:text-night-ink'
                    : 'text-muted hover:text-ink-strong dark:text-night-muted dark:hover:text-night-ink'
                }`}
              >
                {t.label}
              </button>
            )
          })}
        </div>
      </section>

      <section
        aria-label="Übersicht"
        className="rise rounded-xl border border-line bg-surface p-4 dark:border-night-line dark:bg-night-surface"
      >
        <h2 className="text-sm font-semibold text-ink-strong dark:text-night-ink">Übersicht</h2>
        <dl className="mt-3 space-y-2 text-sm">
          <div className="flex items-center justify-between">
            <dt className="text-muted dark:text-night-muted">Habits</dt>
            <dd className="font-medium text-ink-strong dark:text-night-ink">
              {ready ? habits.length : '…'}
            </dd>
          </div>
          <div className="flex items-center justify-between">
            <dt className="text-muted dark:text-night-muted">Speicherort</dt>
            <dd className="font-medium text-ink-strong dark:text-night-ink">Auf diesem Gerät</dd>
          </div>
          <div className="flex items-center justify-between">
            <dt className="text-muted dark:text-night-muted">Offline nutzbar</dt>
            <dd className="font-medium text-accent dark:text-[#a4c6a5]">Ja</dd>
          </div>
        </dl>
      </section>

      <p className="rise px-1 text-xs leading-relaxed text-muted dark:text-night-muted">
        Rhythm speichert alle Daten lokal in deinem Browser — ohne Konto, ohne Server.
        Nach dem ersten Laden funktioniert die App auch ohne Internet.
      </p>
    </div>
  )
}
