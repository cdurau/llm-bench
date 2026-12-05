import { useStore } from '../store'
import type { ThemeMode } from '../types'

const THEME_OPTIONS: { id: ThemeMode; label: string }[] = [
  { id: 'system', label: 'System' },
  { id: 'light', label: 'Hell' },
  { id: 'dark', label: 'Dunkel' },
]

export function SettingsScreen() {
  const { theme, setTheme, habits } = useStore()

  return (
    <>
      <header className="pt-9 pb-5">
        <p className="text-xs font-semibold tracking-[0.14em] text-accent uppercase">Rhythm</p>
        <h1 className="mt-1.5 text-[26px] leading-tight font-semibold tracking-tight">
          Einstellungen
        </h1>
      </header>

      <section className="rounded-2xl border border-line bg-surface p-4 shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
        <h2 className="text-[15px] font-semibold">Erscheinungsbild</h2>
        <p className="mt-1 text-sm text-muted">
          Folgt dem System oder manuell — deine Wahl bleibt gespeichert.
        </p>
        <div
          role="radiogroup"
          aria-label="Erscheinungsbild"
          className="mt-3 grid grid-cols-3 gap-1 rounded-xl border border-line bg-canvas p-1"
        >
          {THEME_OPTIONS.map((o) => {
            const active = theme === o.id
            return (
              <button
                key={o.id}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => void setTheme(o.id)}
                className={`min-h-[44px] rounded-lg text-sm font-medium transition-colors ${
                  active
                    ? 'bg-surface text-ink shadow-[0_1px_2px_rgba(0,0,0,0.08)]'
                    : 'text-muted hover:text-ink'
                }`}
              >
                {o.label}
              </button>
            )
          })}
        </div>
      </section>

      <section className="mt-4 rounded-2xl border border-line bg-surface p-4 shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
        <h2 className="text-[15px] font-semibold">Über Rhythm</h2>
        <p className="mt-1 text-sm leading-relaxed text-muted">
          Habits abhaken, Stimmung festhalten, Serien sehen. Alle Daten liegen lokal auf
          diesem Gerät — ohne Konto, ohne Server, komplett offline nutzbar.
        </p>
        <p className="mt-3 text-xs text-muted">
          {habits.length === 0
            ? 'Noch keine Habits angelegt.'
            : `${habits.length} ${habits.length === 1 ? 'Habit' : 'Habits'} auf diesem Gerät`}
        </p>
      </section>
    </>
  )
}