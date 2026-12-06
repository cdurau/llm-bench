import type { Habit, MoodEntry } from '../lib/db'
import { formatLongDate, todayKey } from '../lib/dates'
import HabitRow from './HabitRow'
import MoodCard from './MoodCard'
import EmptyState from './EmptyState'

export default function TodayScreen({
  habits,
  doneToday,
  streaksByHabit,
  mood,
  onToggle,
  onEdit,
  onAdd,
  onMood,
}: {
  habits: Habit[]
  doneToday: Set<string>
  streaksByHabit: Map<string, { current: number; longest: number }>
  mood: MoodEntry | null
  onToggle: (habitId: string) => void
  onEdit: (habit: Habit) => void
  onAdd: () => void
  onMood: (level: number, note: string) => void
}) {
  const today = todayKey()
  const doneCount = habits.filter((h) => doneToday.has(h.id)).length
  const total = habits.length
  const progress = total > 0 ? Math.round((doneCount / total) * 100) : 0

  return (
    <div className="space-y-5">
      <header className="fade-up">
        <p className="text-sm font-medium text-muted">{formatLongDate(today)}</p>
        <div className="mt-1 flex items-baseline justify-between gap-4">
          <h1 className="text-3xl font-semibold tracking-tight">Heute</h1>
          {total > 0 && (
            <p className="text-sm font-medium text-muted" aria-live="polite">
              {doneCount} von {total}
            </p>
          )}
        </div>
        {total > 0 && (
          <div
            className="mt-3 h-1.5 overflow-hidden rounded-full bg-line"
            role="progressbar"
            aria-valuenow={doneCount}
            aria-valuemin={0}
            aria-valuemax={total}
            aria-label="Tagesfortschritt"
          >
            <div
              className="h-full rounded-full bg-accent transition-[width] duration-500 ease-out motion-reduce:transition-none"
              style={{ width: `${progress}%` }}
            />
          </div>
        )}
      </header>

      {total === 0 ? (
        <EmptyState
          icon={
            <>
              <circle cx="12" cy="12" r="9" />
              <path d="M12 8v8" />
              <path d="M8 12h8" />
            </>
          }
          title="Noch keine Habits"
          hint="Leg dein erstes Habit an – zum Beispiel Trinken, Lesen oder Dehnen. Es dauert weniger als eine Minute."
          action={
            <button
              type="button"
              onClick={onAdd}
              className="mt-2 min-h-11 cursor-pointer rounded-lg bg-ink px-5 text-sm font-semibold text-bg transition-colors hover:bg-[#333] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              Habit anlegen
            </button>
          }
        />
      ) : (
        <ul className="space-y-3">
          {habits.map((habit, index) => (
            <li
              key={habit.id}
              className="fade-up"
              style={{ animationDelay: `${index * 80}ms` }}
            >
              <HabitRow
                habit={habit}
                done={doneToday.has(habit.id)}
                streaks={streaksByHabit.get(habit.id) ?? { current: 0, longest: 0 }}
                onToggle={() => onToggle(habit.id)}
                onEdit={() => onEdit(habit)}
              />
            </li>
          ))}
        </ul>
      )}

      <button
        type="button"
        onClick={onAdd}
        className="min-h-11 w-full cursor-pointer rounded-2xl border border-dashed border-line px-4 text-sm font-medium text-muted transition-colors hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      >
        + Habit hinzufügen
      </button>

      <MoodCard mood={mood} onMood={onMood} />
    </div>
  )
}
