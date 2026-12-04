import type { Habit, MoodEntry } from '../types'
import { calcStreak } from '../utils'
import { MOOD_LABELS, MOOD_EMOJIS, MOOD_COLORS, formatDate } from '../types'

interface Props {
  habits: Habit[]
  today: Date
  onToggle: (id: string, date: string) => void
  onSaveMood: (entry: MoodEntry) => void
  moods: MoodEntry[]
}

export default function TodayScreen({
  habits,
  today,
  onToggle,
  onSaveMood,
  moods,
}: Props) {
  const todayStr = formatDate(today)
  const todayMood = moods.find(m => m.date === todayStr)

  return (
    <div className="px-5 py-4 space-y-6">
      {/* Mood Section */}
      <section>
        <h2 className="text-xs font-semibold uppercase tracking-wider text-text-secondary mb-3">
          Wie fühlst du dich?
        </h2>
        <div className="flex gap-2">
          {MOOD_EMOJIS.map((emoji, i) => {
            const isActive = todayMood?.value === i + 1
            return (
              <button
                key={i}
                onClick={() => onSaveMood({ date: todayStr, value: i + 1, note: '' })}
                className={`flex-1 flex flex-col items-center gap-1 py-3 rounded-xl transition-all duration-200 ${
                  isActive
                    ? 'scale-105'
                    : ''
                }`}
                style={isActive ? {
                  backgroundColor: `${MOOD_COLORS[i]}20`,
                } : undefined}
                title={MOOD_LABELS[i]}
              >
                <span className="text-2xl">{emoji}</span>
                <span className="text-[10px] text-text-muted">{MOOD_LABELS[i]}</span>
              </button>
            )
          })}
        </div>
      </section>

      {/* Divider */}
      <div className="h-px bg-border" />

      {/* Habits Section */}
      <section>
        <h2 className="text-xs font-semibold uppercase tracking-wider text-text-secondary mb-3">
          Gewohnheiten
        </h2>

        {habits.length === 0 ? (
          <div className="text-center py-12 text-text-muted">
            <p className="text-lg mb-1">Noch keine Habits</p>
            <p className="text-sm">Erstelle deinen ersten in den Einstellungen</p>
          </div>
        ) : (
          <div className="space-y-2">
            {habits.map(habit => {
              const isCompleted = habit.completedDates.includes(todayStr)
              const streak = calcStreak(habit.completedDates)

              return (
                <div
                  key={habit.id}
                  className={`group flex items-center gap-3 p-3 rounded-xl bg-surface-card transition-all duration-200 ${
                    isCompleted ? 'opacity-70' : ''
                  }`}
                >
                  {/* Color dot */}
                  <div
                    className="w-3 h-3 rounded-full flex-shrink-0"
                    style={{ backgroundColor: habit.color }}
                  />

                  {/* Emoji */}
                  <span className="text-lg flex-shrink-0">{habit.emoji}</span>

                  {/* Name */}
                  <span className="flex-1 text-sm font-medium truncate">
                    {habit.name}
                  </span>

                  {/* Streak */}
                  {streak > 0 && (
                    <span className="text-xs text-text-secondary flex-shrink-0">
                      🔥 {streak}
                    </span>
                  )}

                  {/* Toggle button */}
                  <button
                    onClick={() => onToggle(habit.id, todayStr)}
                    className="w-7 h-7 rounded-lg flex-shrink-0 flex items-center justify-center transition-all duration-200 border-2 border-border hover:border-border/60"
                    style={isCompleted ? {
                      backgroundColor: habit.color,
                      borderColor: habit.color,
                    } : undefined}
                  >
                    {isCompleted && (
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="white"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    )}
                  </button>
                </div>
              )
            })}
          </div>
        )}
      </section>
    </div>
  )
}
