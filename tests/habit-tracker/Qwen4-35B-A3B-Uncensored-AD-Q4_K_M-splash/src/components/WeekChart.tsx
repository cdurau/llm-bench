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
import { moodLabel } from '../lib/palette'

export interface WeekDay {
  key: string
  label: string
  dateLabel: string
  done: number
  mood: number | null
}

interface ChartTooltipProps {
  active?: boolean
  payload?: ReadonlyArray<{ payload: WeekDay }>
}

function ChartTooltip({ active, payload }: ChartTooltipProps) {
  if (!active || !payload || payload.length === 0) return null
  const d = payload[0].payload
  return (
    <div className="card px-3.5 py-2.5 text-sm">
      <p className="font-medium">{d.dateLabel}</p>
      <p className="mt-0.5 text-ink-soft">
        {d.done} {d.done === 1 ? 'Habit' : 'Habits'} erledigt
      </p>
      <p className="text-ink-soft">
        Stimmung: {d.mood !== null ? moodLabel(d.mood) : '–'}
      </p>
    </div>
  )
}

export function WeekChart({ data }: { data: WeekDay[] }) {
  return (
    <div className="h-56 w-full" role="img" aria-label="Chart der letzten 7 Tage">
      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart data={data} margin={{ top: 8, right: 0, left: 0, bottom: 0 }}>
          <CartesianGrid vertical={false} stroke="var(--line)" />
          <XAxis
            dataKey="label"
            tickLine={false}
            axisLine={false}
            tick={{ fontSize: 12, fill: 'var(--ink-soft)' }}
            dy={6}
          />
          <YAxis yAxisId="left" hide allowDecimals={false} domain={[0, 'auto']} />
          <YAxis
            yAxisId="right"
            orientation="right"
            domain={[1, 5]}
            ticks={[1, 2, 3, 4, 5]}
            tickLine={false}
            axisLine={false}
            width={26}
            tick={{ fontSize: 11, fill: 'var(--ink-soft)' }}
          />
          <Tooltip content={<ChartTooltip />} cursor={{ fill: 'var(--accent-soft)', opacity: 0.5 }} />
          <Bar
            yAxisId="left"
            dataKey="done"
            name="Erledigte Habits"
            fill="var(--accent)"
            radius={[6, 6, 0, 0]}
            maxBarSize={26}
          />
          <Line
            yAxisId="right"
            type="monotone"
            dataKey="mood"
            name="Stimmung"
            stroke="var(--mood-line)"
            strokeWidth={2}
            dot={{ r: 3, fill: 'var(--mood-line)', strokeWidth: 0 }}
            activeDot={{ r: 4.5 }}
            connectNulls={false}
          />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  )
}