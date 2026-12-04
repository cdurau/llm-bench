import type { Habit, MoodEntry } from '../types'
import { calcStreak } from '../utils'
import { getWeekDates, getDayOfWeekShort, formatDate } from '../types'

interface Props {
  habits: Habit[]
  moods: MoodEntry[]
}

export default function WeekScreen({ habits, moods }: Props) {
  const weekDates = getWeekDates()
  const todayStr = formatDate(new Date())

  // Calculate week completion data for each habit
  const weekData = weekDates.map(date => {
    const dateStr = formatDate(date)
    const isToday = dateStr === todayStr

    // Mood for this day
    const moodEntry = moods.find(m => m.date === dateStr)

    return {
      date,
      dateStr,
      isToday,
      dayLabel: getDayOfWeekShort(date),
      mood: moodEntry?.value ?? null,
    }
  })

  return (
    <div className="px-5 py-4 space-y-6">
      {/* Week Mood Chart */}
      <section>
        <h2 className="text-xs font-semibold uppercase tracking-wider text-text-secondary mb-3">
          Diese Woche
        </h2>

        {moods.length === 0 ? (
          <div className="text-center py-12 text-text-muted">
            <p className="text-lg mb-1">Keine Stimmungen</p>
            <p className="text-sm">Trage deine Stimmung heute ein</p>
          </div>
        ) : (
          <div className="bg-surface-card rounded-xl p-4 space-y-4">
            {/* Mood Bar Chart */}
            <div className="flex items-end gap-2 h-32">
              {weekData.map((day, i) => (
                <div
                  key={i}
                  className="flex-1 flex flex-col items-center gap-1"
                >
                  {day.mood !== null ? (
                    <div className="flex-1 flex items-end w-full">
                      <div
                        className="w-full rounded-t-md transition-all duration-300"
                        style={{
                          height: `${(day.mood / 5) * 100}%`,
                          backgroundColor:
                            day.mood === 1
                              ? '#B45309'
                              : day.mood === 2
                                ? '#D97706'
                                : day.mood === 3
                                  ? '#6B7280'
                                  : day.mood === 4
                                    ? '#059669'
                                    : '#0D9488',
                          opacity: day.isToday ? 1 : 0.6,
                        }}
                      />
                    </div>
                  ) : (
                    <div className="flex-1 flex items-center justify-center w-full">
                      <span className="text-xs text-text-muted">—</span>
                    </div>
                  )}
                  <span
                    className={`text-[10px] ${
                      day.isToday ? 'font-semibold text-text-primary' : 'text-text-muted'
                    }`}
                  >
                    {day.dayLabel}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Divider */}
      <div className="h-px bg-border" />

      {/* Habit Completion Grid */}
      <section>
        <h2 className="text-xs font-semibold uppercase tracking-wider text-text-secondary mb-3">
          Habit-Verlauf
        </h2>

        {habits.length === 0 ? (
          <div className="text-center py-12 text-text-muted">
            <p className="text-lg mb-1">Noch keine Habits</p>
            <p className="text-sm">Erstelle deinen ersten in den Einstellungen</p>
          </div>
        ) : (
          <div className="bg-surface-card rounded-xl p-4 space-y-3">
            {habits.map(habit => {
              const streak = calcStreak(habit.completedDates)
              const weekCompletion = weekDates.filter(d =>
                habit.completedDates.includes(formatDate(d))
              ).length

              return (
                <div key={habit.id} className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <span className="text-sm">{habit.emoji}</span>
                    <span className="text-xs font-medium flex-1 truncate">
                      {habit.name}
                    </span>
                    {streak > 0 && (
                      <span className="text-xs text-text-secondary">🔥 {streak}</span>
                    )}
                  </div>
                  <div className="flex gap-1">
                    {weekDates.map(d => {
                      const dateStr = formatDate(d)
                      const completed = habit.completedDates.includes(dateStr)
                      const isToday = dateStr === todayStr

                      return (
                        <div
                          key={d.toISOString()}
                          className="flex-1 h-6 rounded-sm flex items-center justify-center"
                          style={{
                            backgroundColor: completed ? habit.color : undefined,
                            opacity: completed ? 1 : isToday ? 0.3 : 0.15,
                          }}
                        >
                          {completed && (
                            <svg
                              width="10"
                              height="10"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="white"
                              strokeWidth="4"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <polyline points="20 6 9 17 4 12" />
                            </svg>
                          )}
                        </div>
                      )
                    })}
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </section>
    </div>
  )
}
