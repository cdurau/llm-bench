import type { Habit } from '../types'
import type { HabitColor, HabitEmoji } from '../types'
import {
  HABIT_COLORS,
  HABIT_EMOJIS,
} from '../types'
import { useState, useCallback } from 'react'

interface Props {
  habits: Habit[]
  onAdd: (name: string, color: string, emoji: string, order: number) => void
  onUpdate: (id: string, updates: Partial<Habit>) => void
  onDelete: (id: string) => void
  dark: boolean
  onToggleDark: (dark: boolean) => void
}

export default function SettingsScreen({
  habits,
  onAdd,
  onUpdate,
  onDelete,
  dark,
  onToggleDark,
}: Props) {
  const [showAdd, setShowAdd] = useState(false)
  const [newName, setNewName] = useState('')
  const [newColor, setNewColor] = useState<HabitColor>(HABIT_COLORS[0])
  const [newEmoji, setNewEmoji] = useState<HabitEmoji>(HABIT_EMOJIS[0])
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editName, setEditName] = useState('')
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null)

  const handleAdd = useCallback(() => {
    if (!newName.trim()) return
    onAdd(newName.trim(), newColor, newEmoji, habits.length)
    setNewName('')
    setShowAdd(false)
  }, [newName, newColor, newEmoji, habits.length, onAdd])

  const handleSaveEdit = useCallback((id: string) => {
    if (editName.trim()) {
      onUpdate(id, { name: editName.trim() })
    }
    setEditingId(null)
    setEditName('')
  }, [editName, onUpdate])

  const handleDelete = useCallback((id: string) => {
    onDelete(id)
    setConfirmDelete(null)
  }, [onDelete])

  return (
    <div className="px-5 py-4 space-y-6">
      {/* Dark Mode */}
      <section>
        <h2 className="text-xs font-semibold uppercase tracking-wider text-text-secondary mb-3">
          Erscheinungsbild
        </h2>
        <div className="bg-surface-card rounded-xl p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-lg">{dark ? '🌙' : '☀️'}</span>
            <span className="text-sm font-medium">Dark Mode</span>
          </div>
          <button
            onClick={() => onToggleDark(!dark)}
            className={`relative w-11 h-6 rounded-full transition-colors duration-200 ${
              dark ? 'bg-accent' : 'bg-border'
            }`}
          >
            <span
              className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform duration-200 ${
                dark ? 'translate-x-5' : ''
              }`}
            />
          </button>
        </div>
      </section>

      {/* Divider */}
      <div className="h-px bg-border" />

      {/* Add Habit */}
      <section>
        <h2 className="text-xs font-semibold uppercase tracking-wider text-text-secondary mb-3">
          Gewohnheiten
        </h2>

        {!showAdd ? (
          <button
            onClick={() => setShowAdd(true)}
            className="w-full py-3 rounded-xl border-2 border-dashed border-border hover:border-border/60 text-text-secondary text-sm font-medium transition-colors"
          >
            + Neue Gewohnheit
          </button>
        ) : (
          <div className="bg-surface-card rounded-xl p-4 space-y-4">
            <div className="space-y-3">
              {/* Emoji Picker */}
              <div>
                <label className="text-xs text-text-secondary mb-1.5 block">Icon</label>
                <div className="flex flex-wrap gap-1">
                  {HABIT_EMOJIS.map(emoji => (
                    <button
                      key={emoji}
                      onClick={() => setNewEmoji(emoji)}
                      className={`w-9 h-9 rounded-lg flex items-center justify-center text-lg transition-all ${
                        newEmoji === emoji ? 'bg-accent-light scale-110' : 'hover:bg-border/30'
                      }`}
                    >
                      {emoji}
                    </button>
                  ))}
                </div>
              </div>

              {/* Color Picker */}
              <div>
                <label className="text-xs text-text-secondary mb-1.5 block">Farbe</label>
                <div className="flex flex-wrap gap-2">
                  {HABIT_COLORS.map(color => (
                    <button
                      key={color}
                      onClick={() => setNewColor(color)}
                      className={`w-8 h-8 rounded-lg transition-all ${
                        newColor === color ? 'ring-2 ring-offset-2 scale-110' : 'hover:scale-105'
                      }`}
                      style={{
                        backgroundColor: color,
                      }}
                    />
                  ))}
                </div>
              </div>

              {/* Name Input */}
              <div>
                <label className="text-xs text-text-secondary mb-1.5 block">Name</label>
                <input
                  type="text"
                  value={newName}
                  onChange={e => setNewName(e.target.value)}
                  placeholder="z.B. Meditation"
                  className="w-full px-3 py-2.5 rounded-lg border border-border bg-surface text-sm placeholder:text-text-muted focus:outline-none focus:border-accent/50"
                  autoFocus
                  onKeyDown={e => e.key === 'Enter' && handleAdd()}
                />
              </div>
            </div>

            <div className="flex gap-2">
              <button
                onClick={handleAdd}
                disabled={!newName.trim()}
                className="flex-1 py-2.5 rounded-lg bg-accent text-white text-sm font-medium disabled:opacity-40 disabled:cursor-not-allowed transition-opacity"
              >
                Hinzufügen
              </button>
              <button
                onClick={() => { setShowAdd(false); setNewName('') }}
                className="px-4 py-2.5 rounded-lg border border-border text-sm font-medium text-text-secondary hover:bg-border/20 transition-colors"
              >
                Abbrechen
              </button>
            </div>
          </div>
        )}
      </section>

      {/* Divider */}
      <div className="h-px bg-border" />

      {/* Existing Habits */}
      {habits.length > 0 && (
        <section>
          <h3 className="text-xs font-medium text-text-muted mb-2">Bestehende Habits</h3>
          <div className="space-y-1">
            {habits.map(habit => (
              <div
                key={habit.id}
                className="flex items-center gap-2 py-2"
              >
                <div
                  className="w-3 h-3 rounded-full flex-shrink-0"
                  style={{ backgroundColor: habit.color }}
                />
                <span className="text-sm flex-1 truncate">{habit.emoji} {habit.name}</span>

                {editingId === habit.id ? (
                  <input
                    type="text"
                    value={editName}
                    onChange={e => setEditName(e.target.value)}
                    className="w-24 px-2 py-1 text-sm rounded border border-border bg-surface focus:outline-none focus:border-accent/50"
                    autoFocus
                    onKeyDown={e => {
                      if (e.key === 'Enter') handleSaveEdit(habit.id)
                      if (e.key === 'Escape') setEditingId(null)
                    }}
                  />
                ) : (
                  <button
                    onClick={() => {
                      setEditingId(habit.id)
                      setEditName(habit.name)
                    }}
                    className="p-1.5 text-text-muted hover:text-text-secondary transition-colors"
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                      <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                    </svg>
                  </button>
                )}

                {confirmDelete === habit.id ? (
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => handleDelete(habit.id)}
                      className="p-1.5 text-red-500 hover:text-red-600 transition-colors"
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="3 6 5 6 21 6" />
                        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                      </svg>
                    </button>
                    <button
                      onClick={() => setConfirmDelete(null)}
                      className="p-1.5 text-text-muted hover:text-text-secondary transition-colors"
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="18" y1="6" x2="6" y2="18" />
                        <line x1="6" y1="6" x2="18" y2="18" />
                      </svg>
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => setConfirmDelete(habit.id)}
                    className="p-1.5 text-text-muted hover:text-red-500 transition-colors"
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="3 6 5 6 21 6" />
                      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                    </svg>
                  </button>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="pt-4 pb-6 text-center text-xs text-text-muted">
        <p>Rhythm v1.0 — Alles lokal, nichts im Cloud.</p>
      </footer>
    </div>
  )
}
