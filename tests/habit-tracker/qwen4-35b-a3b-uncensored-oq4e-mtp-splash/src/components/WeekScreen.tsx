import { useMemo } from 'react'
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
import type { AppData } from '../useAppData'
import { formatDayMonth, formatWeekday, lastNDays, todayKey } from '../dates'
import { EmptyState } from './EmptyState'

interface DayData {
  short: string
  label: string
  day: string
  done: number
  mood: number | null
}

export function WeekScreen({ data }: { data: AppData }) {
  const days = useMemo(() => lastNDays(7), [])

  const chartData: DayData[] = useMemo(() => {
    const moodByDate = new Map(data.moods.map((m) => [m.date, m.value]))
    return days.map((key) => ({
      short: formatWeekday(key),
      label: `${formatWeekday(key)}, ${formatDayMonth(key)}`,
      day: key,
      done: data.checkins.filter((c) => c.date === key).length,
      mood: moodByDate.get(key) ?? null,
    }))
  }, [data.checkins, data.moods, days])

  const hasData = chartData.some((d) => d.done > 0 || d.mood !== null)
  const totalDone = chartData.reduce((sum, d) => sum + d.done, 0)
  const moodCount = chartData.filter((d) => d.mood !== null).length
  const today = todayKey()

  return (
    <div className="space-y-5">
      <header className="animate-rise">
        <p className="text-xs font-medium uppercase tracking-[0.12em] text-ink-soft">Woche</p>
        <h1 className="mt-1 text-[26px] font-semibold leading-tight tracking-tight">
          Deine letzten 7 Tage
        </h1>
      </header>

      {!hasData ? (
        <EmptyState
          title="Noch keine Daten"
          hint="Sobald du Habits abhakst und deine Stimmung einträgst, erscheint hier dein Wochenverlauf."
        />
      ) : (
        <section
          className="animate-rise rounded-2xl border border-line bg-surface p-5 shadow-[0_1px_2px_rgba(0,0,0,0.03)]"
          aria-label="Wochenübersicht"
        >
          <div className="mb-4 flex flex-wrap gap-x-5 gap-y-1 text-xs text-ink-soft">
            <span className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-sm bg-accent" aria-hidden />
              Erledigte Habits
            </span>
            <span className="flex items-center gap-2">
              <span className="h-0.5 w-4 rounded bg-[#b0603f]" aria-hidden />
              Stimmung
            </span>
          </div>

          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={chartData} margin={{ top: 8, right: 4, bottom: 0, left: -18 }}>
                <CartesianGrid stroke="var(--line)" strokeDasharray="3 4" vertical={false} />
                <XAxis
                  dataKey="short"
                  tick={{ fontSize: 10, fill: 'var(--ink-soft)' }}
                  tickLine={false}
                  axisLine={{ stroke: 'var(--line)' }}
                  interval={0}
                />
                <YAxis
                  yAxisId="done"
                  allowDecimals={false}
                  tick={{ fontSize: 10, fill: 'var(--ink-soft)' }}
                  tickLine={false}
                  axisLine={false}
                  width={34}
                />
                <YAxis
                  yAxisId="mood"
                  orientation="right"
                  domain={[0.5, 5.5]}
                  ticks={[1, 2, 3, 4, 5]}
                  tick={{ fontSize: 10, fill: 'var(--ink-soft)' }}
                  tickLine={false}
                  axisLine={false}
                  width={22}
                />
                <Tooltip
                  cursor={{ fill: 'rgba(120,120,110,0.06)' }}
                  contentStyle={{
                    backgroundColor: 'var(--surface)',
                    border: '1px solid var(--line)',
                    borderRadius: 12,
                    fontSize: 12,
                    color: 'var(--ink)',
                  }}
                  formatter={(value, name) => {
                    if (name === 'done')
                      return [String(value ?? 0), 'Erledigte Habits']
                    if (value == null) return ['—', 'Stimmung']
                    return [String(value), 'Stimmung']
                  }}
                  labelFormatter={(_, payload) =>
                    payload?.[0]?.payload?.label ?? ''
                  }
                />
                <Bar
                  yAxisId="done"
                  dataKey="done"
                  fill="var(--accent)"
                  radius={[5, 5, 0, 0]}
                  maxBarSize={26}
                />
                <Line
                  yAxisId="mood"
                  dataKey="mood"
                  stroke="#b0603f"
                  strokeWidth={2}
                  dot={{ r: 3, fill: '#b0603f', strokeWidth: 0 }}
                  activeDot={{ r: 4 }}
                  connectNulls
                />
              </ComposedChart>
            </ResponsiveContainer>
          </div>

          <dl className="mt-5 grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-line bg-canvas p-3">
              <dt className="text-[11px] font-medium uppercase tracking-wider text-ink-soft">
                Habits erledigt
              </dt>
              <dd className="mt-0.5 text-lg font-semibold tracking-tight">{totalDone}</dd>
            </div>
            <div className="rounded-xl border border-line bg-canvas p-3">
              <dt className="text-[11px] font-medium uppercase tracking-wider text-ink-soft">
                Stimmungen erfasst
              </dt>
              <dd className="mt-0.5 text-lg font-semibold tracking-tight">
                {moodCount} von 7
              </dd>
            </div>
          </dl>
        </section>
      )}

      {hasData ? (
        <p className="text-xs text-ink-soft">
          Datenstand: {formatDayMonth(today)} · alles bleibt lokal auf deinem Gerät.
        </p>
      ) : null}
    </div>
  )
}