import { useState, useEffect, useMemo } from 'react'
import { getLast7Days, getLogsForDateRange, getMoodLogsForDateRange } from '../db'
import type { HabitLog, MoodLog } from '../types'
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  LineChart,
  Line,
} from 'recharts'

export function WeekScreen() {
  const [habits, setHabits] = useState<{ id: string; name: string; color: string; emoji: string }[]>([])
  const [habitLogs, setHabitLogs] = useState<HabitLog[]>([])
  const [moodLogs, setMoodLogs] = useState<MoodLog[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    const [h, logs, moods] = await Promise.all([
      (await import('../db')).getHabits(),
      getLogsForDateRange(getLast7Days()[0], getLast7Days()[6]),
      getMoodLogsForDateRange(getLast7Days()[0], getLast7Days()[6]),
    ])
    setHabits(h)
    setHabitLogs(logs)
    setMoodLogs(moods)
    setLoading(false)
  }

  const weekDays = useMemo(() => getLast7Days(), [])

  const habitData = useMemo(() => {
    return weekDays.map((date) => {
      const dayLogs = habitLogs.filter((l) => l.date === date)
      const completed = dayLogs.filter((l) => l.completed).length
      const total = habits.length
      const point: Record<string, number | string> = {
        label: date.slice(5),
        tag: getWeekdayName(date),
      }
      habits.forEach((h) => {
        const log = dayLogs.find((l) => l.habitId === h.id)
        point[h.id] = log?.completed ? 1 : 0
      })
      point['completed'] = completed
      point['total'] = total
      return point
    })
  }, [weekDays, habitLogs, habits])

  const moodData = useMemo(() => {
    const moodMap: Record<string, number> = {}
    moodLogs.forEach((m) => {
      moodMap[m.date] = m.mood
    })
    return weekDays.map((date) => ({
      tag: getWeekdayName(date),
      label: date.slice(5),
      mood: moodMap[date] != null ? moodMap[date] : null,
    }))
  }, [weekDays, moodLogs])

  if (loading) return <div style={{ padding: 40, textAlign: 'center', color: 'var(--text-tertiary, #a8a29e)' }}>Laden...</div>

  return (
    <div style={{ padding: '0 16px', paddingBottom: 100 }}>
      <div style={{ padding: '20px 0 16px' }}>
        <div style={{ fontSize: 32, fontWeight: 700, color: 'var(--text-primary, #1c1917)', letterSpacing: '-0.02em', marginBottom: 4 }}>
          Woche
        </div>
        <div style={{ fontSize: 14, color: 'var(--text-secondary, #78716c)' }}>
          {weekDays[0].slice(5)} - {weekDays[6].slice(5)}
        </div>
      </div>

      {/* Habit chart */}
      {habits.length > 0 && (
        <div
          style={{
            background: 'var(--bg-surface, #ffffff)',
            border: '1px solid var(--border-card, #e7e5e4)',
            borderRadius: 16,
            padding: 20,
            marginBottom: 20,
          }}
        >
          <h3 style={{ fontSize: 15, fontWeight: 600, color: 'var(--text-secondary, #78716c)', marginTop: 0, marginBottom: 16, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
            Erledigte Habits
          </h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={habitData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-chart-grid, #e7e5e4)" vertical={false} />
              <XAxis
                dataKey="tag"
                tick={{ fontSize: 12, fill: 'var(--text-secondary, #78716c)' }}
                axisLine={{ stroke: 'var(--color-chart-grid, #e7e5e4)' }}
                tickLine={false}
              />
              <YAxis
                tick={{ fontSize: 12, fill: 'var(--text-secondary, #78716c)' }}
                axisLine={false}
                tickLine={false}
                allowDecimals={false}
              />
              <Tooltip
                contentStyle={{
                  background: 'var(--bg-surface, #ffffff)',
                  border: '1px solid var(--border-card, #e7e5e4)',
                  borderRadius: 8,
                  fontSize: 13,
                }}
              />
              {habits.map((h) => (
                <Bar key={h.id} dataKey={h.id} stackId="a" fill={h.color} radius={[0, 0, 0, 0]} />
              ))}
            </BarChart>
          </ResponsiveContainer>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 12, justifyContent: 'center' }}>
            {habits.map((h) => (
              <span key={h.id} style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 12, color: 'var(--text-secondary, #78716c)' }}>
                <span style={{ width: 8, height: 8, borderRadius: 2, background: h.color }} />
                {h.emoji} {h.name}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Mood chart */}
      <div
        style={{
          background: 'var(--bg-surface, #ffffff)',
          border: '1px solid var(--border-card, #e7e5e4)',
          borderRadius: 16,
          padding: 20,
        }}
      >
        <h3 style={{ fontSize: 15, fontWeight: 600, color: 'var(--text-secondary, #78716c)', marginTop: 0, marginBottom: 16, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
          Stimmungsverlauf
        </h3>
        <ResponsiveContainer width="100%" height={220}>
          <LineChart data={moodData}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-chart-grid, #e7e5e4)" vertical={false} />
            <XAxis
              dataKey="tag"
              tick={{ fontSize: 12, fill: 'var(--text-secondary, #78716c)' }}
              axisLine={{ stroke: 'var(--color-chart-grid, #e7e5e4)' }}
              tickLine={false}
            />
            <YAxis
              domain={[1, 5]}
              tick={{ fontSize: 12, fill: 'var(--text-secondary, #78716c)' }}
              axisLine={false}
              tickLine={false}
              ticks={[1, 2, 3, 4, 5]}
            />
            <Tooltip
              contentStyle={{
                background: 'var(--bg-surface, #ffffff)',
                border: '1px solid var(--border-card, #e7e5e4)',
                borderRadius: 8,
                fontSize: 13,
              }}
            />
            <Line
              type="monotone"
              dataKey="mood"
              stroke="#6366f1"
              strokeWidth={2.5}
              dot={{ fill: '#6366f1', strokeWidth: 2, r: 4 }}
              activeDot={{ r: 6, fill: '#6366f1' }}
            />
          </LineChart>
        </ResponsiveContainer>
        {moodLogs.length === 0 && (
          <div style={{ textAlign: 'center', padding: 20, color: 'var(--text-tertiary, #a8a29e)', fontSize: 13 }}>
            Noch keine Stimmungseinträge
          </div>
        )}
      </div>
    </div>
  )
}

function getWeekdayName(dateStr: string): string {
  const d = new Date(dateStr + 'T00:00:00')
  return d.toLocaleDateString('de-DE', { weekday: 'short' })
}
