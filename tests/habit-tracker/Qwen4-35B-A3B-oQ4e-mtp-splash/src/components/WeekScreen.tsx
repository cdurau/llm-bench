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
import { lastNDays, parseDateKey } from '../dates'
import type { Tracker } from '../tracker'

const MOOD_EMOJIS = ['😞', '😕', '😐', '🙂', '😄']

interface WeekDay {
  key: string
  label: string
  erledigt: number
  stimmung: number | null
}

interface WeekScreenProps {
  tracker: Tracker
  isDark: boolean
}

interface TooltipProps {
  active?: boolean
  payload?: Array<{ payload: WeekDay }>
}

function WeekTooltip({ active, payload }: TooltipProps) {
  if (!active || !payload || payload.length === 0) return null
  const day = payload[0].payload
  return (
    <div className="card-surface rounded-xl px-3 py-2 text-xs">
      <p className="font-semibold">{day.label}</p>
      <p className="mt-1 text-muted">
        {day.erledigt} {day.erledigt === 1 ? 'Habit' : 'Habits'} erledigt
      </p>
      {day.stimmung !== null && (
        <p className="text-muted">
          Stimmung: {MOOD_EMOJIS[day.stimmung - 1]} {day.stimmung}/5
        </p>
      )}
    </div>
  )
}

export default function WeekScreen({ tracker, isDark }: WeekScreenProps) {
  const days = lastNDays(7)

  const data: WeekDay[] = days.map((key) => {
    const date = parseDateKey(key)
    const erledigt = tracker.habits.reduce(
      (count, habit) =>
        count + (tracker.doneDatesByHabit[habit.id]?.has(key) ? 1 : 0),
      0,
    )
    const mood = tracker.moodByDate[key]
    return {
      key,
      label: date.toLocaleDateString('de-DE', { weekday: 'short' }),
      erledigt,
      stimmung: mood ? mood.level : null,
    }
  })

  const hasData = data.some((day) => day.erledigt > 0 || day.stimmung !== null)

  const first = parseDateKey(days[0])
  const last = parseDateKey(days[days.length - 1])
  const shortDate = (date: Date) =>
    date.toLocaleDateString('de-DE', { day: 'numeric', month: 'short' })

  const totalDone = data.reduce((sum, day) => sum + day.erledigt, 0)
  const moodDays = data.filter((day) => day.stimmung !== null)
  const avgMood =
    moodDays.length > 0
      ? moodDays.reduce((sum, day) => sum + (day.stimmung ?? 0), 0) /
        moodDays.length
      : null

  const gridColor = isDark ? 'rgba(255,255,255,0.07)' : 'rgba(0,0,0,0.06)'
  const tickColor = isDark ? '#A09C96' : '#787774'
  const barColor = isDark ? '#8FC7A9' : '#2F6B4F'
  const lineColor = isDark ? '#D9A94F' : '#956400'

  return (
    <>
      <header className="mb-6">
        <p className="text-sm font-medium text-muted">
          {shortDate(first)} – {shortDate(last)}
        </p>
        <h1 className="mt-1 font-serif text-3xl font-semibold tracking-tight">
          Woche
        </h1>
      </header>

      {!hasData ? (
        <div className="card-surface animate-fade-in flex flex-col items-center rounded-2xl px-6 py-10 text-center">
          <svg
            className="h-12 w-12 text-muted"
            viewBox="0 0 48 48"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            aria-hidden
          >
            <path d="M10 40V26" />
            <path d="M24 40V12" />
            <path d="M38 40v-9" />
          </svg>
          <h2 className="mt-4 text-lg font-semibold">Noch keine Daten</h2>
          <p className="mt-1 text-sm text-muted">
            Sobald du Habits abhakst und deine Stimmung notierst, erscheint
            hier dein Wochenverlauf.
          </p>
        </div>
      ) : (
        <>
          <div className="card-surface rounded-2xl p-4">
            <div className="h-56">
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart
                  data={data}
                  margin={{ top: 8, right: 0, left: -14, bottom: 0 }}
                >
                  <CartesianGrid vertical={false} stroke={gridColor} />
                  <XAxis
                    dataKey="label"
                    tickLine={false}
                    axisLine={false}
                    tick={{ fontSize: 11, fill: tickColor }}
                    dy={4}
                  />
                  <YAxis
                    yAxisId="left"
                    allowDecimals={false}
                    tickLine={false}
                    axisLine={false}
                    tick={{ fontSize: 11, fill: tickColor }}
                    width={36}
                    domain={[
                      0,
                      (dataMax: number) => Math.max(2, Math.ceil(dataMax)),
                    ]}
                  />
                  <YAxis
                    yAxisId="right"
                    orientation="right"
                    domain={[1, 5]}
                    ticks={[1, 2, 3, 4, 5]}
                    hide
                  />
                  <Tooltip
                    content={<WeekTooltip />}
                    cursor={{ fill: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.04)' }}
                  />
                  <Bar
                    yAxisId="left"
                    dataKey="erledigt"
                    name="Erledigte Habits"
                    fill={barColor}
                    radius={[6, 6, 2, 2]}
                    maxBarSize={26}
                  />
                  <Line
                    yAxisId="right"
                    type="monotone"
                    dataKey="stimmung"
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
            <div className="mt-3 flex items-center justify-center gap-5 text-xs text-muted">
              <span className="flex items-center gap-1.5">
                <span
                  className="h-2.5 w-2.5 rounded-sm"
                  style={{ backgroundColor: barColor }}
                  aria-hidden
                />
                Erledigte Habits
              </span>
              <span className="flex items-center gap-1.5">
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: lineColor }}
                  aria-hidden
                />
                Stimmungsverlauf
              </span>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3">
            <div className="card-surface rounded-2xl p-4">
              <p className="text-xs font-medium uppercase tracking-wider text-muted">
                Erledigt (7 Tage)
              </p>
              <p className="mt-1 text-2xl font-semibold">{totalDone}</p>
            </div>
            <div className="card-surface rounded-2xl p-4">
              <p className="text-xs font-medium uppercase tracking-wider text-muted">
                Ø Stimmung
              </p>
              <p className="mt-1 text-2xl font-semibold">
                {avgMood !== null ? avgMood.toFixed(1) : '–'}
              </p>
            </div>
          </div>
        </>
      )}
    </>
  )
}
