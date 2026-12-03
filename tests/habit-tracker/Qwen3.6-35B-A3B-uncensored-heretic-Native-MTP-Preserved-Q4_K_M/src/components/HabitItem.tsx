import { useState } from 'react'
import type { Habit } from '../types'

interface HabitItemProps {
  habit: Habit
  completed: boolean
  streak: number
  onToggle: () => void
  onDelete: () => void
  onEdit: (name: string) => void
}

export function HabitItem({ habit, completed, streak, onToggle, onDelete, onEdit }: HabitItemProps) {
  const [editing, setEditing] = useState(false)
  const [name, setName] = useState(habit.name)

  const handleSave = () => {
    if (name.trim()) {
      onEdit(name.trim())
    } else {
      setName(habit.name)
    }
    setEditing(false)
  }

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 14,
        padding: '16px 20px',
        background: 'var(--bg-card, #ffffff)',
        border: '1px solid var(--border-card, #e7e5e4)',
        borderRadius: 14,
        transition: 'all 0.15s ease',
        cursor: 'pointer',
        userSelect: 'none',
      }}
      onClick={onToggle}
      role="checkbox"
      aria-checked={completed}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          onToggle()
        }
      }}
    >
      <div
        style={{
          width: 28,
          height: 28,
          borderRadius: 8,
          border: `2px solid ${completed ? habit.color : 'var(--color-checkbox, #d6d3d1)'}`,
          background: completed ? habit.color : 'transparent',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
          transition: 'all 0.2s ease',
        }}
      >
        {completed && (
          <span style={{ color: '#ffffff', fontSize: 14, fontWeight: 700 }}>
            {'\u2713'}
          </span>
        )}
      </div>

      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          {editing ? (
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              onBlur={handleSave}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleSave()
                if (e.key === 'Escape') {
                  setName(habit.name)
                  setEditing(false)
                }
              }}
              autoFocus
              onClick={(e) => e.stopPropagation()}
              style={{
                fontSize: 16,
                fontWeight: 500,
                background: 'transparent',
                border: 'none',
                outline: 'none',
              color: 'var(--text-primary, #1c1917)',
                fontFamily: 'inherit',
                width: '100%',
              }}
            />
          ) : (
            <>
              <span style={{ fontSize: 20 }}>{habit.emoji}</span>
              <span
                style={{
                  fontSize: 16,
                  fontWeight: 500,
                  color: completed ? 'var(--text-tertiary, #a8a29e)' : 'var(--text-primary, #1c1917)',
                  textDecoration: completed ? 'line-through' : 'none',
                  opacity: completed ? 0.6 : 1,
                }}
              >
                {habit.name}
              </span>
            </>
          )}
        </div>
        {streak > 0 && !editing && (
          <span
            style={{
              fontSize: 12,
              color: 'var(--text-tertiary, #78716c)',
              marginTop: 2,
              display: 'block',
            }}
          >
        {streak} {streak === 1 ? 'Tag' : 'Tage'} in Folge
          </span>
        )}
      </div>

      <div
        style={{
          width: 8,
          height: 8,
          borderRadius: '50%',
          background: habit.color,
          flexShrink: 0,
        }}
      />

      <button
        onClick={(e) => {
          e.stopPropagation()
          onDelete()
        }}
        style={{
          width: 36,
          height: 36,
          borderRadius: 8,
          border: 'none',
          background: 'transparent',
          color: 'var(--text-tertiary, #a8a29e)',
          cursor: 'pointer',
          fontSize: 18,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
          transition: 'color 0.15s ease',
        }}
        type="button"
        aria-label="Löschen"
      >
          {'\u{1F5D1}'}
      </button>
    </div>
  )
}
