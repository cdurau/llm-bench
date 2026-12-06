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
import type { Entry, Habit, MoodEntry } from '../lib/db'
import { lastNDays, weekdayLabel, weekdayLong } from '../lib/dates'
import EmptyState from './EmptyState'

const MOOD_EMOJIS: Record<number, string> = {
  1: '😞',
  2: '🙁',
  3: '😐',
  4: '🙂',
  5: '😄',
}

function ChartTooltip({
  active,
  payload,
}: {
  active?: boolean
  payload?: { payload: WeekPoint }[]
}) {
  if (!active || !payload?.length) return null
  const point = payload[0].payload
  return (
    <div className="rounded-xl border border-line bg-card px-3 py-2 text-sm shadow-[0_2px_8px_rgba(0,0,0,0.06)]">
      <p className="font-semibold">{weekdayLong(point.key)}</p>
      <p className="text-muted">
        {point.done} {point.done === 1 ? 'Habit erledigt' : 'Habits erledigt'}
      </p>
      {point.mood !== null && (
        <p className="text-muted">
          Stimmung: {MOOD_EMOJIS[point.mood]} {point.mood}/5
        </p>
      )}
    </div>
  )
}

interface WeekPoint {
  key: string
  label: string
  done: number
  mood: number | null
}

export default function WeekScreen({
  habits,
  entries,
  moods,
}: {
  habits: Habit[]
  entries: Entry[]
  moods: MoodEntry[]
}) {
  const data = useMemo<WeekPoint[]>(() => {
    return lastNDays(7).map((date) => ({
      key: date,
      label: weekdayLabel(date),
      done: entries.filter((e) => e.date === date).length,
      mood: moods.find((m) => m.date === date)?.level ?? null,
    }))
  }, [entries, moods])

  const hasData = data.some((d) => d.done > 0 || d.mood !== null)

  return (
    <div className="space-y-5">
      <header className="fade-up">
        <p className="text-sm font-medium text-muted">Deine letzten 7 Tage</p>
        <h1 className="mt-1 text-3xl font-semibold tracking-tight">Woche</h1>
      </header>

      {!hasData ? (
        <EmptyState
          icon={
            <>
              <path d="M5.5 19.5v-7" />
              <path d="M12 19.5V5.5" />
              <path d="M18.5 19.5v-10" />
            </>
          }
          title="Noch keine Daten"
          hint={
            habits.length === 0
              ? 'Sobald du Habits anlegst und abhakest, siehst du hier deinen Verlauf.'
              : 'Hake Habits ab und notiere deine Stimmung – nach wenigen Tagen erscheint hier dein Wochenverlauf.'
          }
        />
      ) : (
        <section
          aria-label="Wochenverlauf"
          className="fade-up rounded-2xl border border-line bg-card p-4 shadow-[0_1px_3px_rgba(0,0,0,0.03)]"
        >
          <div className="h-[260px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={data} margin={{ top: 8, right: 4, bottom: 0, left: -18 }}>
                <CartesianGrid vertical={false} stroke="rgba(128,128,128,0.15)" />
                <XAxis
                  dataKey="label"
                  tickLine={false}
                  axisLine={false}
                  tick={{ fill: 'var(--muted)', fontSize: 12 }}
                />
                <YAxis
                  yAxisId="done"
                  allowDecimals={false}
                  tickLine={false}
                  axisLine={false}
                  width={34}
                  tick={{ fill: 'var(--muted)', fontSize: 12 }}
                />
                <YAxis yAxisId="mood" hide domain={[0.5, 5.5]} />
                <Tooltip content={<ChartTooltip />} cursor={{ fill: 'rgba(128,128,128,0.06)' }} />
                <Bar
                  yAxisId="done"
                  dataKey="done"
                  name="Erledigte Habits"
                  fill="var(--accent)"
                  radius={[6, 6, 0, 0]}
                  maxBarSize={26}
                />
                <Line
                  yAxisId="mood"
                  dataKey="mood"
                  name="Stimmung"
                  stroke="#b04845"
                  strokeWidth={2}
                  dot={{ r: 3, fill: '#b04845', strokeWidth: 0 }}
                  activeDot={{ r: 5 }}
                  connectNulls
                />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-2 flex items-center gap-4 text-xs text-muted">
            <span className="flex items-center gap-1.5">
              <span aria-hidden className="inline-block size-2.5 rounded-sm bg-accent" />
              Erledigte Habits
            </span>
            <span className="flex items-center gap-1.5">
              <span aria-hidden className="inline-block h-0.5 w-4 rounded bg-[#b04845]" />
              Stimmungsverlauf
            </span>
          </div>
        </section>
      )}
    </div>
  )
}
