import { useMemo, type CSSProperties } from 'react'
import { EmptyState } from '../components/EmptyState'
import { WeekChart, type WeekDay } from '../components/WeekChart'
import type { RhythmApi } from '../hooks/useRhythm'
import { formatLong, formatWeekdayShort, lastNDays } from '../lib/dates'

export function WeekScreen({ rhythm }: { rhythm: RhythmApi }) {
  const days: WeekDay[] = useMemo(() => {
    return lastNDays(7).map((key) => {
      const mood = rhythm.moods[key]
      return {
        key,
        label: formatWeekdayShort(key),
        dateLabel: formatLong(key),
        done: rhythm.habits.filter((h) => rhythm.isDone(h.id, key)).length,
        mood: mood && mood.value >= 1 ? mood.value : null,
      }
    })
  }, [rhythm])

  const totalDone = days.reduce((sum, d) => sum + d.done, 0)
  const moodValues = days.filter((d) => d.mood !== null).map((d) => d.mood as number)
  const avgMood =
    moodValues.length > 0
      ? moodValues.reduce((a, b) => a + b, 0) / moodValues.length
      : null
  const bestDay =
    totalDone > 0 ? days.reduce((best, d) => (d.done > best.done ? d : best), days[0]) : null

  const hasData = rhythm.habits.length > 0 || moodValues.length > 0

  return (
    <div className="pt-10">
      <header className="rise">
        <p className="text-xs font-semibold tracking-[0.16em] text-ink-soft uppercase">Woche</p>
        <h1 className="mt-2 font-serif text-3xl tracking-tight">Letzte 7 Tage</h1>
      </header>

      {!hasData ? (
        <EmptyState
          title="Noch keine Daten"
          text="Sobald du Habits abhakst und Stimmungen notierst, erscheint hier dein Wochenverlauf."
        />
      ) : (
        <>
          <section className="card rise mt-6 p-4" aria-label="Wochenverlauf">
            <div className="mb-2 flex items-center justify-center gap-5 text-xs text-ink-soft">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-sm bg-accent" aria-hidden="true" />
                Erledigte Habits
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-0.5 w-4 rounded-full bg-mood-line" aria-hidden="true" />
                Stimmung
              </span>
            </div>
            <WeekChart data={days} />
          </section>

          <div className="mt-4 grid grid-cols-3 gap-3">
            <div className="card rise p-3.5" style={{ '--index': 1 } as CSSProperties}>
              <p className="text-[11px] font-medium tracking-wide text-ink-soft uppercase">
                Erledigt
              </p>
              <p className="mt-1 text-xl font-semibold tracking-tight">{totalDone}</p>
            </div>
            <div className="card rise p-3.5" style={{ '--index': 2 } as CSSProperties}>
              <p className="text-[11px] font-medium tracking-wide text-ink-soft uppercase">
                Ø Stimmung
              </p>
              <p className="mt-1 text-xl font-semibold tracking-tight">
                {avgMood !== null ? avgMood.toLocaleString('de-DE', { maximumFractionDigits: 1 }) : '–'}
              </p>
            </div>
            <div className="card rise p-3.5" style={{ '--index': 3 } as CSSProperties}>
              <p className="text-[11px] font-medium tracking-wide text-ink-soft uppercase">
                Bester Tag
              </p>
              <p className="mt-1 text-xl font-semibold tracking-tight">
                {bestDay ? `${bestDay.label} · ${bestDay.done}` : '–'}
              </p>
            </div>
          </div>
        </>
      )}
    </div>
  )
}