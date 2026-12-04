import {
  Bar,
  CartesianGrid,
  ComposedChart,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { useStore } from '../state/store'
import { lastNDays, shortDate, weekdayShort } from '../lib/dates'
import EmptyState from './EmptyState'

interface DayData {
  label: string
  full: string
  done: number
  mood: number | null
}

function GermanTooltip({
  active,
  payload,
}: {
  active?: boolean
  payload?: { payload: DayData }[]
}) {
  if (!active || !payload?.length) return null
  const d = payload[0].payload
  return (
    <div className="rounded-lg border border-line bg-surface px-3 py-2 text-xs shadow-[0_2px_8px_rgba(0,0,0,0.04)] dark:border-night-line dark:bg-night-surface">
      <p className="font-medium text-ink-strong dark:text-night-ink">{d.full}</p>
      <p className="mt-0.5 text-muted dark:text-night-muted">
        {d.done === 0 ? 'Keine Habits erledigt' : `${d.done} von Habits erledigt`}
      </p>
      <p className="text-muted dark:text-night-muted">
        {d.mood === null ? 'Keine Stimmung' : `Stimmung: ${d.mood} von 5`}
      </p>
    </div>
  )
}

export default function WeekScreen() {
  const { ready, habits, checkins, moods, theme } = useStore()

  if (!ready) {
    return (
      <p className="pt-16 text-center text-sm text-muted dark:text-night-muted" role="status">
        Lädt …
      </p>
    )
  }

  const days = lastNDays(7)
  const data: DayData[] = days.map((date) => {
    let done = 0
    for (const habit of habits) {
      if (checkins.get(habit.id)?.has(date)) done++
    }
    const mood = moods.get(date)
    return {
      label: weekdayShort(date),
      full: shortDate(date),
      done,
      mood: mood?.value ?? null,
    }
  })

  const totalCheckins = data.reduce((sum, d) => sum + d.done, 0)
  const moodDays = data.filter((d) => d.mood !== null)
  const avgMood =
    moodDays.length > 0
      ? moodDays.reduce((sum, d) => sum + (d.mood ?? 0), 0) / moodDays.length
      : null

  const hasData = totalCheckins > 0 || moodDays.length > 0

  const isDark = theme === 'dark' || (theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches)
  const barColor = isDark ? '#7fb083' : '#346538'
  const lineColor = isDark ? '#d9bc7a' : '#956400'
  const gridColor = isDark ? '#2e3134' : '#eaeaea'
  const axisColor = isDark ? '#9a9891' : '#787774'

  return (
    <div className="space-y-4">
      <header className="rise">
        <p className="text-xs font-medium uppercase tracking-[0.08em] text-muted dark:text-night-muted">
          {shortDate(days[0])} – {shortDate(days[6])}
        </p>
        <h1 className="mt-1 font-serif text-3xl tracking-tight text-ink-strong dark:text-night-ink">
          Woche
        </h1>
      </header>

      {!hasData ? (
        <EmptyState
          title="Noch keine Daten"
          text="Sobald du Habits abhakst und deine Stimmung notierst, erscheint hier dein Wochenverlauf."
        />
      ) : (
        <>
          <section
            aria-label="Chart der letzten 7 Tage"
            className="rise rounded-xl border border-line bg-surface p-4 dark:border-night-line dark:bg-night-surface"
          >
            <div className="mb-3 flex items-center gap-4 text-xs text-muted dark:text-night-muted">
              <span className="flex items-center gap-1.5">
                <span className="size-2.5 rounded-sm" style={{ backgroundColor: barColor }} aria-hidden="true" />
                Erledigte Habits
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-0.5 w-4 rounded-full" style={{ backgroundColor: lineColor }} aria-hidden="true" />
                Stimmung
              </span>
            </div>
            <div className="h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={data} margin={{ top: 4, right: 4, bottom: 0, left: -22 }}>
                  <CartesianGrid stroke={gridColor} strokeDasharray="2 6" vertical={false} />
                  <XAxis
                    dataKey="label"
                    tickLine={false}
                    axisLine={false}
                    tick={{ fill: axisColor, fontSize: 11 }}
                    dy={4}
                  />
                  <YAxis
                    yAxisId="count"
                    allowDecimals={false}
                    domain={[0, Math.max(habits.length, 1)]}
                    tickLine={false}
                    axisLine={false}
                    tick={{ fill: axisColor, fontSize: 11 }}
                    width={34}
                  />
                  <YAxis
                    yAxisId="mood"
                    orientation="right"
                    domain={[0, 5]}
                    hide
                  />
                  <Tooltip content={<GermanTooltip />} cursor={{ fill: isDark ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.03)' }} />
                  <Bar
                    yAxisId="count"
                    dataKey="done"
                    name="Erledigte Habits"
                    fill={barColor}
                    radius={[4, 4, 0, 0]}
                    maxBarSize={28}
                  />
                  <Line
                    yAxisId="mood"
                    type="monotone"
                    dataKey="mood"
                    name="Stimmung"
                    stroke={lineColor}
                    strokeWidth={2}
                    dot={{ r: 3, fill: lineColor, strokeWidth: 0 }}
                    activeDot={{ r: 4 }}
                    connectNulls={false}
                  />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
          </section>

          <section
            aria-label="Wochenbilanz"
            className="rise grid grid-cols-2 gap-2.5"
          >
            <div className="rounded-xl border border-line bg-surface p-4 dark:border-night-line dark:bg-night-surface">
              <p className="text-xs uppercase tracking-wider text-muted dark:text-night-muted">
                Check-ins
              </p>
              <p className="mt-1 font-serif text-2xl text-ink-strong dark:text-night-ink">
                {totalCheckins}
              </p>
            </div>
            <div className="rounded-xl border border-line bg-surface p-4 dark:border-night-line dark:bg-night-surface">
              <p className="text-xs uppercase tracking-wider text-muted dark:text-night-muted">
                Ø Stimmung
              </p>
              <p className="mt-1 font-serif text-2xl text-ink-strong dark:text-night-ink">
                {avgMood === null ? '–' : avgMood.toFixed(1)}
                {avgMood !== null && <span className="text-sm text-muted dark:text-night-muted"> / 5</span>}
              </p>
            </div>
          </section>
        </>
      )}
    </div>
  )
}
