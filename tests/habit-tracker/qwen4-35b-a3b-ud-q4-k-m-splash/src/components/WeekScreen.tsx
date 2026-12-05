import {
  Bar,
  ComposedChart,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { MOOD_EMOJI, MOOD_LABEL, type Mood } from '../lib/types'

export interface WeekPoint {
  label: string
  date: string
  done: number
  mood?: Mood['value']
}

interface Props {
  data: WeekPoint[]
  totalHabits: number
  dark: boolean
}

function ChartTooltip({
  active,
  payload,
}: {
  active?: boolean
  payload?: Array<{ payload: WeekPoint }>
}) {
  if (!active || !payload?.length) return null
  const point = payload[0].payload
  return (
    <div className="rounded-xl border border-line bg-surface px-3.5 py-2.5 text-sm shadow-[0_2px_8px_rgba(0,0,0,0.04)] dark:border-line-dark dark:bg-surface-dark">
      <p className="font-semibold">{point.label}</p>
      <p className="text-ink-soft dark:text-ink-soft-dark">
        {point.done} {point.done === 1 ? 'Habit' : 'Habits'} erledigt
      </p>
      {point.mood && (
        <p className="text-ink-soft dark:text-ink-soft-dark">
          Stimmung: {MOOD_EMOJI[point.mood]} {MOOD_LABEL[point.mood]}
        </p>
      )}
    </div>
  )
}

export default function WeekScreen({ data, totalHabits, dark }: Props) {
  const hasData = data.some((d) => d.done > 0 || d.mood !== undefined)

  return (
    <div className="space-y-4">
      <header className="rise">
        <h1 className="text-2xl font-semibold tracking-tight">Woche</h1>
        <p className="text-sm text-ink-faint dark:text-ink-faint-dark">Die letzten 7 Tage</p>
      </header>

      {hasData ? (
        <section className="rise rounded-card border border-line bg-surface p-5 dark:border-line-dark dark:bg-surface-dark">
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={data} margin={{ top: 8, right: 4, bottom: 0, left: -22 }}>
                <XAxis
                  dataKey="label"
                  tickLine={false}
                  axisLine={false}
                  tick={{ fontSize: 12, fill: dark ? '#8a8781' : '#787774' }}
                />
                <YAxis
                  domain={[0, Math.max(totalHabits, 1)]}
                  allowDecimals={false}
                  tickLine={false}
                  axisLine={false}
                  width={40}
                  tick={{ fontSize: 12, fill: dark ? '#8a8781' : '#787774' }}
                />
                <YAxis yAxisId="mood" domain={[0.5, 5.5]} hide />
                <Tooltip content={<ChartTooltip />} cursor={{ fill: 'rgba(0,0,0,0.04)' }} />
                <Bar
                  dataKey="done"
                  name="Erledigte Habits"
                  fill={dark ? '#9cc5a5' : '#3d6b47'}
                  radius={[6, 6, 2, 2]}
                  maxBarSize={28}
                  isAnimationActive={false}
                />
                <Line
                  yAxisId="mood"
                  dataKey="mood"
                  name="Stimmung"
                  stroke={dark ? '#e3c46e' : '#c99b2e'}
                  strokeWidth={2}
                  dot={{ r: 3.5, strokeWidth: 0, fill: dark ? '#e3c46e' : '#c99b2e' }}
                  connectNulls={false}
                  isAnimationActive={false}
                />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-xs text-ink-faint dark:text-ink-faint-dark">
            <span className="inline-flex items-center gap-1.5">
              <span
                aria-hidden="true"
                className="inline-block h-2.5 w-2.5 rounded-sm"
                style={{ backgroundColor: dark ? '#9cc5a5' : '#3d6b47' }}
              />
              Erledigte Habits pro Tag
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span
                aria-hidden="true"
                className="inline-block h-0.5 w-4 rounded-full"
                style={{ backgroundColor: dark ? '#e3c46e' : '#c99b2e' }}
              />
              Stimmungsverlauf (1–5)
            </span>
          </div>
        </section>
      ) : (
        <section className="rise rounded-card border border-line bg-surface p-8 text-center dark:border-line-dark dark:bg-surface-dark">
          <p className="mx-auto mb-1 max-w-56 text-ink-soft dark:text-ink-soft-dark">
            Noch keine Daten diese Woche.
          </p>
          <p className="text-sm text-ink-faint dark:text-ink-faint-dark">
            Hake Habits ab und trag deine Stimmung ein – dann erscheint hier dein Verlauf.
          </p>
        </section>
      )}
    </div>
  )
}