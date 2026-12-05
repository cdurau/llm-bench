import type { AppData } from '../useAppData'
import type { ThemeMode } from '../types'

const THEMES: { id: ThemeMode; label: string; hint: string }[] = [
  { id: 'system', label: 'System', hint: 'Folgt der Einstellung deines Geräts.' },
  { id: 'light', label: 'Hell', hint: 'Immer heller Modus.' },
  { id: 'dark', label: 'Dunkel', hint: 'Immer dunkler Modus.' },
]

export function SettingsScreen({ data }: { data: AppData }) {
  return (
    <div className="space-y-5">
      <header className="animate-rise">
        <p className="text-xs font-medium uppercase tracking-[0.12em] text-ink-soft">
          Einstellungen
        </p>
        <h1 className="mt-1 text-[26px] font-semibold leading-tight tracking-tight">Rhythm</h1>
      </header>

      <section
        className="animate-rise rounded-2xl border border-line bg-surface p-5 shadow-[0_1px_2px_rgba(0,0,0,0.03)]"
        aria-label="Erscheinungsbild"
      >
        <h2 className="text-[15px] font-semibold tracking-tight">Erscheinungsbild</h2>
        <div
          className="mt-3 grid grid-cols-3 gap-1.5 rounded-xl border border-line bg-canvas p-1.5"
          role="radiogroup"
          aria-label="Farbmodus"
        >
          {THEMES.map((t) => {
            const selected = data.theme === t.id
            return (
              <button
                key={t.id}
                type="button"
                role="radio"
                aria-checked={selected}
                onClick={() => void data.setTheme(t.id)}
                className={`min-h-11 rounded-lg text-sm font-medium transition-colors ${
                  selected ? 'bg-ink text-canvas' : 'text-ink-soft hover:text-ink'
                }`}
              >
                {t.label}
              </button>
            )
          })}
        </div>
        <p className="mt-2.5 text-xs text-ink-soft">
          {THEMES.find((t) => t.id === data.theme)?.hint}
        </p>
      </section>

      <section
        className="animate-rise rounded-2xl border border-line bg-surface p-5 shadow-[0_1px_2px_rgba(0,0,0,0.03)]"
        aria-label="Über die App"
      >
        <h2 className="text-[15px] font-semibold tracking-tight">Über Rhythm</h2>
        <p className="mt-2 text-sm text-ink-soft">
          Gewohnheiten und Stimmung, ruhig festgehalten. Alle Daten liegen lokal auf deinem Gerät —
          die App funktioniert auch ohne Internet.
        </p>
        <dl className="mt-4 space-y-2 text-sm">
          <div className="flex justify-between border-b border-line pb-2">
            <dt className="text-ink-soft">Habits</dt>
            <dd className="font-medium">{data.habits.length}</dd>
          </div>
          <div className="flex justify-between border-b border-line pb-2">
            <dt className="text-ink-soft">Erledigte Einträge</dt>
            <dd className="font-medium">{data.checkins.length}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-ink-soft">Stimmungstage</dt>
            <dd className="font-medium">{data.moods.length}</dd>
          </div>
        </dl>
      </section>
    </div>
  )
}