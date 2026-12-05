import type { ThemePreference } from '../types'

interface SettingsScreenProps {
  theme: ThemePreference
  onThemeChange: (preference: ThemePreference) => void
}

const THEME_OPTIONS: Array<{ id: ThemePreference; label: string }> = [
  { id: 'system', label: 'System' },
  { id: 'light', label: 'Hell' },
  { id: 'dark', label: 'Dunkel' },
]

export default function SettingsScreen({
  theme,
  onThemeChange,
}: SettingsScreenProps) {
  return (
    <>
      <header className="mb-6">
        <h1 className="font-serif text-3xl font-semibold tracking-tight">
          Einstellungen
        </h1>
      </header>

      <div className="space-y-4">
        <section className="card-surface rounded-2xl p-4" aria-label="Aussehen">
          <h2 className="text-sm font-semibold">Aussehen</h2>
          <p className="mt-1 text-sm text-muted">
            Wähle, wie Rhythm aussieht.
          </p>
          <div
            className="mt-3 grid grid-cols-3 gap-1.5 rounded-xl border border-line bg-canvas p-1"
            role="radiogroup"
            aria-label="Design"
          >
            {THEME_OPTIONS.map((option) => {
              const selected = theme === option.id
              return (
                <button
                  key={option.id}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => onThemeChange(option.id)}
                  className={`focus-ring rounded-lg border px-2 py-2.5 text-sm font-medium transition-colors ${
                    selected
                      ? 'border-line bg-card text-ink'
                      : 'border-transparent text-muted hover:text-ink'
                  }`}
                >
                  {option.label}
                </button>
              )
            })}
          </div>
        </section>

        <section className="card-surface rounded-2xl p-4" aria-label="Deine Daten">
          <h2 className="text-sm font-semibold">Deine Daten</h2>
          <p className="mt-1 text-sm text-muted">
            Alle Habits, Stimmungen und Notizen bleiben lokal in deinem
            Browser (IndexedDB). Kein Konto, kein Server, nichts wird
            geteilt.
          </p>
        </section>

        <p className="text-center text-xs text-muted">Rhythm · Version 1.0</p>
      </div>
    </>
  )
}
