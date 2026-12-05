import type { ThemeMode } from '../lib/theme'

interface Props {
  mode: ThemeMode
  onModeChange: (mode: ThemeMode) => void
}

const modes: Array<{ id: ThemeMode; label: string }> = [
  { id: 'system', label: 'System' },
  { id: 'light', label: 'Hell' },
  { id: 'dark', label: 'Dunkel' },
]

export default function SettingsScreen({ mode, onModeChange }: Props) {
  return (
    <div className="space-y-4">
      <header className="rise">
        <h1 className="text-2xl font-semibold tracking-tight">Einstellungen</h1>
        <p className="text-sm text-ink-faint dark:text-ink-faint-dark">Darstellung und Daten</p>
      </header>

      <section className="rise rounded-card border border-line bg-surface p-5 dark:border-line-dark dark:bg-surface-dark">
        <p className="mb-3 font-semibold">Erscheinungsbild</p>
        <div
          className="grid grid-cols-3 gap-1 rounded-xl bg-canvas p-1 dark:bg-canvas-dark"
          role="radiogroup"
          aria-label="Erscheinungsbild"
        >
          {modes.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              role="radio"
              aria-checked={mode === id}
              onClick={() => onModeChange(id)}
              className={`min-h-[44px] rounded-lg text-sm font-medium transition-colors ${
                mode === id
                  ? 'bg-surface text-ink shadow-[0_1px_4px_rgba(0,0,0,0.06)] dark:bg-surface-dark dark:text-ink-dark'
                  : 'text-ink-faint dark:text-ink-faint-dark'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </section>

      <section className="rise rounded-card border border-line bg-surface p-5 text-sm text-ink-soft dark:border-line-dark dark:bg-surface-dark dark:text-ink-soft-dark">
        <p className="mb-1 font-semibold text-ink dark:text-ink-dark">Über Rhythm</p>
        <p>
          Rhythm ist ein Habit- und Stimmungs-Tracker, der komplett auf deinem Gerät bleibt. Alle
          Daten liegen lokal in der Datenbank deines Browsers und funktionieren auch offline. Nach
          dem ersten Laden kannst du die App über das Teilen-Menü installieren.
        </p>
      </section>
    </div>
  )
}