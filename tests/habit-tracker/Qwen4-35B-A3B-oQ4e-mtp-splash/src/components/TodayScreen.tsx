import { useEffect, useState } from 'react'
import { colorOf } from '../colors'
import { todayKey } from '../dates'
import { currentStreak, longestStreak } from '../streaks'
import type { Tracker, HabitInput } from '../tracker'
import type { Habit, MoodLevel } from '../types'
import HabitSheet from './HabitSheet'
import { CheckIcon, FlameIcon, PencilIcon, PlusIcon } from './icons'

const MOOD_OPTIONS: Array<{ level: MoodLevel; emoji: string; label: string }> = [
  { level: 1, emoji: '😞', label: 'Sehr schlecht' },
  { level: 2, emoji: '😕', label: 'Eher schlecht' },
  { level: 3, emoji: '😐', label: 'Neutral' },
  { level: 4, emoji: '🙂', label: 'Gut' },
  { level: 5, emoji: '😄', label: 'Sehr gut' },
]

interface TodayScreenProps {
  tracker: Tracker
}

export default function TodayScreen({ tracker }: TodayScreenProps) {
  const today = todayKey()
  const [sheetOpen, setSheetOpen] = useState(false)
  const [editing, setEditing] = useState<Habit | null>(null)
  const [note, setNote] = useState('')

  const todayMood = tracker.moodByDate[today]
  const savedNote = todayMood?.note ?? ''

  useEffect(() => {
    setNote(savedNote)
  }, [savedNote])

  const total = tracker.habits.length
  const doneCount = tracker.habits.filter((habit) =>
    tracker.doneDatesByHabit[habit.id]?.has(today),
  ).length

  const dateLine = new Date().toLocaleDateString('de-DE', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  })

  const openNew = () => {
    setEditing(null)
    setSheetOpen(true)
  }

  const openEdit = (habit: Habit) => {
    setEditing(habit)
    setSheetOpen(true)
  }

  const handleSubmit = (input: HabitInput) => {
    if (editing) {
      tracker.updateHabit({ ...editing, ...input })
    } else {
      tracker.addHabit(input)
    }
    setSheetOpen(false)
  }

  const handleDelete = () => {
    if (editing) tracker.deleteHabit(editing.id)
    setSheetOpen(false)
  }

  return (
    <>
      <header className="mb-6">
        <p className="text-sm font-medium text-muted">{dateLine}</p>
        <div className="mt-1 flex items-center justify-between gap-3">
          <h1 className="font-serif text-3xl font-semibold tracking-tight">
            Heute
          </h1>
          <button
            type="button"
            onClick={openNew}
            aria-label="Neues Habit anlegen"
            className="focus-ring flex h-11 w-11 items-center justify-center rounded-xl bg-accent-soft text-accent transition-transform active:scale-[0.96]"
          >
            <PlusIcon className="h-5 w-5" />
          </button>
        </div>

        {total > 0 && (
          <div className="mt-4">
            <div className="flex items-center gap-1.5">
              <p className="text-sm text-muted">
                {doneCount} von {total} erledigt
              </p>
              {doneCount === total && (
                <CheckIcon className="h-4 w-4 text-accent" />
              )}
            </div>
            <div
              className="mt-2 h-1.5 overflow-hidden rounded-full bg-line"
              role="progressbar"
              aria-valuenow={doneCount}
              aria-valuemin={0}
              aria-valuemax={total}
              aria-label="Tagesfortschritt"
            >
              <div
                className="h-full w-full origin-left rounded-full bg-accent transition-transform duration-500"
                style={{ transform: `scaleX(${total ? doneCount / total : 0})` }}
              />
            </div>
          </div>
        )}
      </header>

      <section
        aria-label="Stimmung"
        className="card-surface mb-4 rounded-2xl p-4"
      >
        <h2 className="text-sm font-semibold">Wie ist deine Stimmung?</h2>
        <div className="mt-3 flex justify-between gap-2">
          {MOOD_OPTIONS.map((option) => {
            const selected = todayMood?.level === option.level
            return (
              <button
                key={option.level}
                type="button"
                onClick={() => tracker.saveMood(today, option.level, note)}
                aria-pressed={selected}
                aria-label={`Stimmung: ${option.label}`}
                className={`focus-ring flex h-12 flex-1 items-center justify-center rounded-xl text-2xl transition-colors ${
                  selected
                    ? 'bg-accent-soft ring-2 ring-accent'
                    : 'hover:bg-canvas'
                }`}
              >
                <span aria-hidden>{option.emoji}</span>
              </button>
            )
          })}
        </div>
        {todayMood && (
          <input
            value={note}
            onChange={(event) => setNote(event.target.value)}
            onBlur={() => tracker.saveMood(today, todayMood.level, note)}
            onKeyDown={(event) => {
              if (event.key === 'Enter') {
                event.currentTarget.blur()
              }
            }}
            maxLength={120}
            placeholder="Notiz (optional)"
            aria-label="Notiz zur Stimmung"
            className="focus-ring mt-3 w-full rounded-xl border border-line bg-canvas px-3.5 py-2.5 text-sm"
          />
        )}
      </section>

      {total === 0 ? (
        <div className="card-surface animate-fade-in flex flex-col items-center rounded-2xl px-6 py-10 text-center">
          <svg
            className="h-12 w-12 text-muted"
            viewBox="0 0 48 48"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden
          >
            <rect x="6" y="6" width="36" height="36" rx="10" />
            <path d="m16 25 6 6 11-13" />
          </svg>
          <h2 className="mt-4 text-lg font-semibold">Noch keine Habits</h2>
          <p className="mt-1 text-sm text-muted">
            Starte mit einem kleinen Schritt – zum Beispiel morgens Wasser
            trinken.
          </p>
          <button
            type="button"
            onClick={openNew}
            className="focus-ring mt-5 rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-accent-ink transition-transform active:scale-[0.98]"
          >
            Habit anlegen
          </button>
        </div>
      ) : (
        <ul className="space-y-3" aria-label="Habits für heute">
          {tracker.habits.map((habit, index) => {
            const done = tracker.doneDatesByHabit[habit.id]?.has(today) ?? false
            const doneDates = tracker.doneDatesByHabit[habit.id] ?? new Set<string>()
            const current = currentStreak(doneDates)
            const longest = longestStreak(doneDates)
            const color = colorOf(habit.color)

            return (
              <li
                key={habit.id}
                className="animate-rise"
                style={{ animationDelay: `${index * 60}ms` }}
              >
                <div className="card-surface flex items-center gap-2 rounded-2xl p-2.5">
                  <button
                    type="button"
                    onClick={() => tracker.toggleCheckin(habit.id, today)}
                    aria-pressed={done}
                    className="focus-ring flex min-h-11 flex-1 items-center gap-3 rounded-xl px-1.5 text-left"
                  >
                    <span
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-xl"
                      style={{
                        backgroundColor: `color-mix(in srgb, ${color.base} 14%, transparent)`,
                      }}
                      aria-hidden
                    >
                      {habit.emoji}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span
                        className={`block truncate text-[15px] font-medium transition-colors ${
                          done ? 'text-muted' : ''
                        }`}
                      >
                        {habit.name}
                      </span>
                      {(current > 0 || longest > 0) && (
                        <span className="mt-0.5 flex items-center gap-1.5 text-xs text-muted">
                          {current > 0 && (
                            <>
                              <FlameIcon className="h-3.5 w-3.5" />
                              {current} {current === 1 ? 'Tag' : 'Tage'} Serie
                            </>
                          )}
                          {current > 0 && longest > 0 && (
                            <span aria-hidden>·</span>
                          )}
                          {longest > 0 && (
                            <span>Längste: {longest} {longest === 1 ? 'Tag' : 'Tage'}</span>
                          )}
                        </span>
                      )}
                    </span>
                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 transition-colors duration-200 ${
                        done ? 'border-transparent' : 'border-line'
                      }`}
                      style={done ? { backgroundColor: color.base } : undefined}
                      aria-hidden
                    >
                      {done && (
                        <CheckIcon className="animate-check-pop h-4 w-4 text-white" />
                      )}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => openEdit(habit)}
                    aria-label={`${habit.name} bearbeiten`}
                    className="focus-ring flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-muted transition-colors hover:text-ink"
                  >
                    <PencilIcon className="h-4.5 w-4.5" />
                  </button>
                </div>
              </li>
            )
          })}
        </ul>
      )}

      <HabitSheet
        open={sheetOpen}
        habit={editing}
        onClose={() => setSheetOpen(false)}
        onSubmit={handleSubmit}
        onDelete={handleDelete}
      />
    </>
  )
}
