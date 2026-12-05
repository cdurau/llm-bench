import { useMemo } from 'react'
import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { useStore } from '../store'
import { lastNDays, weekdayShort } from '../lib/dates'
import { EmptyState } from './EmptyState'
import { ChartIcon } from './icons'

interface DayStat {
  day: string
  count: number
  mood: number | null
}

export function WeekScreen() {
  const { checkins, moods, streaks, isDark } = useStore()

  const days = useMemo<DayStat[]>(() => {
    const keys = lastNDays(7)
    const counts = new Map<string, number>(keys.map((k) => [k, 0]))
    for (const key of checkins) {
      const date = key.slice(key.indexOf('|') + 1)
      if (counts.has(date)) counts.set(date, (counts.get(date) ?? 0) + 1)
    }
    return keys.map((k) => ({
      day: weekdayShort(k),
      count: counts.get(k) ?? 0,
      mood: moods[k]?.value ?? null,
    }))
  }, [checkins, moods])

  const totalCheckins = days.reduce((sum, d) => sum + d.count, 0)
  const moodValues = days.map((d) => d.mood).filter((v): v is number => v !== null)
  const avgMood =
    moodValues.length > 0
      ? (moodValues.reduce((a, b) => a + b, 0) / moodValues.length).toFixed(1)
      : null
  const bestStreak = Object.values(streaks).reduce((max, s) => Math.max(max, s.best), 0)
  const hasData = totalCheckins > 0 || moodValues.length > 0

  const accent = isDark ? '#7cc79b' : '#2f7a4f'
  const gridColor = isDark ? '#303338' : '#e9e7e2'
  const tickColor = isDark ? '#a09d96' : '#6f6d67'
  const tooltipStyle = {
    background: isDark ? '#1f2124' : '#ffffff',
    border: `1px solid ${gridColor}`,
    borderRadius: 12,
    color: isDark ? '#e9e7e3' : '#26282c',
    fontSize: 12,
  }

  return (
    <>
      <header className="pt-9 pb-5">
        <p className="text-xs font-semibold tracking-[0.14em] text-accent uppercase">Rhythm</p>
        <h1 className="mt-1.5 text-[26px] leading-tight font-semibold tracking-tight">
          Letzte 7 Tage
        </h1>
      </header>

      {hasData ? (
        <>
          <div className="grid grid-cols-3 gap-2.5">
            <Stat label="Erledigt" value={String(totalCheckins)} />
            <Stat label="Ø Stimmung" value={avgMood ?? '—'} />
            <Stat label="Längste Serie" value={String(bestStreak)} />
          </div>

          <section className="mt-4 rounded-2xl border border-line bg-surface p-4 shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
            <h2 className="text-[15px] font-semibold">Erledigte Habits pro Tag</h2>
            <div className="mt-3 h-44">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={days} margin={{ top: 4, right: 4, bottom: 0, left: -30 }}>
                  <CartesianGrid vertical={false} stroke={gridColor} strokeDasharray="3 6" />
                  <XAxis
                    dataKey="day"
                    tickLine={false}
                    axisLine={false}
                    tick={{ fontSize: 11, fill: tickColor }}
                  />
                  <YAxis
                    allowDecimals={false}
                    tickLine={false}
                    axisLine={false}
                    tick={{ fontSize: 11, fill: tickColor }}
                  />
                  <Tooltip
                    cursor={{ fill: isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.04)' }}
                    contentStyle={tooltipStyle}
                    labelStyle={{ color: tickColor }}
                  />
                  <Bar dataKey="count" name="Erledigt" fill={accent} radius={[6, 6, 0, 0]} maxBarSize={26} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </section>

          <section className="mt-4 rounded-2xl border border-line bg-surface p-4 shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
            <h2 className="text-[15px] font-semibold">Stimmungsverlauf</h2>
            <div className="mt-3 h-44">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={days} margin={{ top: 4, right: 4, bottom: 0, left: -30 }}>
                  <CartesianGrid vertical={false} stroke={gridColor} strokeDasharray="3 6" />
                  <XAxis
                    dataKey="day"
                    tickLine={false}
                    axisLine={false}
                    tick={{ fontSize: 11, fill: tickColor }}
                  />
                  <YAxis
                    domain={[0.5, 5.5]}
                    ticks={[1, 2, 3, 4, 5]}
                    tickLine={false}
                    axisLine={false}
                    tick={{ fontSize: 11, fill: tickColor }}
                  />
                  <Tooltip
                    cursor={{ stroke: gridColor }}
                    contentStyle={tooltipStyle}
                    labelStyle={{ color: tickColor }}
                  />
                  <Line
                    dataKey="mood"
                    name="Stimmung"
                    type="monotone"
                    stroke={accent}
                    strokeWidth={2.5}
                    dot={{ r: 3.5, fill: accent, strokeWidth: 0 }}
                    activeDot={{ r: 5 }}
                    connectNulls={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </section>
        </>
      ) : (
        <EmptyState
          icon={<ChartIcon className="h-7 w-7" />}
          title="Noch keine Daten"
          text="Sobald du Habits abhakst oder deine Stimmung einträgst, erscheint hier dein Wochenverlauf."
        />
      )}
    </>
  )
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-line bg-surface px-3 py-3.5 text-center shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
      <p className="text-xl font-semibold tracking-tight">{value}</p>
      <p className="mt-0.5 text-[11px] font-medium text-muted">{label}</p>
    </div>
  )
}