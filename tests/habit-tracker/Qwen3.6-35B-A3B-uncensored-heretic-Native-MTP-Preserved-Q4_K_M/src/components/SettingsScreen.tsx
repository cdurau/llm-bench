import { useState, useEffect, useCallback } from 'react'
import { getHabits, deleteHabit } from '../db'
import { useTheme } from '../context/ThemeContext'
import type { Habit } from '../types'

export function SettingsScreen() {
  const { theme, toggle } = useTheme()
  const [habits, setHabits] = useState<Habit[]>([])
  const [loading, setLoading] = useState(true)

  const loadHabits = useCallback(async () => {
    const data = await getHabits()
    setHabits(data)
    setLoading(false)
  }, [])

  useEffect(() => {
    loadHabits()
  }, [loadHabits])

  const handleDelete = async (id: string) => {
    await deleteHabit(id)
    loadHabits()
  }

  const handleReset = async () => {
    if (window.confirm('Alle Daten löschen?')) {
      const db = await import('../db')
      const database = await db.getDB()
      await database.clear('habits')
      await database.clear('habitLogs')
      await database.clear('moodLogs')
      setHabits([])
    }
  }

  const isDark = theme === 'dark'

  if (loading) return <div style={{ padding: 40, textAlign: 'center', color: 'var(--text-tertiary, #a8a29e)' }}>Laden...</div>

  return (
    <div style={{ padding: '0 16px', paddingBottom: 100 }}>
      <div style={{ padding: '20px 0 16px' }}>
        <div style={{ fontSize: 32, fontWeight: 700, color: 'var(--text-primary, #1c1917)', letterSpacing: '-0.02em', marginBottom: 4 }}>
          Einstellungen
        </div>
      </div>

      {/* Appearance */}
      <div
        style={{
          background: 'var(--bg-surface, #ffffff)',
          border: '1px solid var(--border-card, #e7e5e4)',
          borderRadius: 16,
          padding: 20,
          marginBottom: 16,
        }}
      >
        <h3 style={{ fontSize: 15, fontWeight: 600, color: 'var(--text-secondary, #78716c)', marginTop: 0, marginBottom: 16, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
          Erscheinungsbild
        </h3>
        <button
          onClick={toggle}
          style={{
            width: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '12px 0',
            border: 'none',
            background: 'transparent',
            cursor: 'pointer',
            fontSize: 16,
            color: 'var(--text-primary, #1c1917)',
          }}
        >
          <span>{isDark ? 'Dunkler Modus' : 'Heller Modus'}</span>
          <span style={{ fontSize: 20 }}>{isDark ? '\u{1F319}' : '\u2600\uFE0F'}</span>
        </button>
      </div>

      {/* Habits list */}
      <div
        style={{
          background: 'var(--bg-surface, #ffffff)',
          border: '1px solid var(--border-card, #e7e5e4)',
          borderRadius: 16,
          padding: 20,
          marginBottom: 16,
        }}
      >
        <h3 style={{ fontSize: 15, fontWeight: 600, color: 'var(--text-secondary, #78716c)', marginTop: 0, marginBottom: 16, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
          Gewohnheiten ({habits.length})
        </h3>
        {habits.length === 0 ? (
          <div style={{ textAlign: 'center', padding: 20, color: 'var(--text-tertiary, #a8a29e)', fontSize: 14 }}>
            Keine Gewohnheiten vorhanden
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {habits.map((h) => (
              <div
                key={h.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  padding: '12px 16px',
                  background: isDark ? 'var(--bg-card, #1c1917)' : 'var(--bg-input, #fafaf9)',
                  borderRadius: 10,
                  border: '1px solid var(--border-card, #e7e5e4)',
                }}
              >
                <span style={{ fontSize: 22 }}>{h.emoji}</span>
                <span style={{ flex: 1, fontSize: 15, color: 'var(--text-primary, #1c1917)' }}>{h.name}</span>
                <div style={{ width: 10, height: 10, borderRadius: '50%', background: h.color, flexShrink: 0 }} />
                <button
                  onClick={() => handleDelete(h.id)}
                  style={{
                    width: 32,
                    height: 32,
                    borderRadius: 8,
                    border: 'none',
                    background: isDark ? 'var(--color-surface-hover, #292524)' : 'var(--color-surface-hover, #f0eeec)',
                    color: 'var(--text-secondary, #78716c)',
                    cursor: 'pointer',
                    fontSize: 16,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {'\u{1F5D1}'}
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Data */}
      <div
        style={{
          background: 'var(--bg-surface, #ffffff)',
          border: '1px solid var(--border-card, #e7e5e4)',
          borderRadius: 16,
          padding: 20,
        }}
      >
        <h3 style={{ fontSize: 15, fontWeight: 600, color: 'var(--text-secondary, #78716c)', marginTop: 0, marginBottom: 16, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
          Daten
        </h3>
        <button
          onClick={handleReset}
          style={{
            width: '100%',
            padding: '12px 20px',
            borderRadius: 8,
            border: '1px solid var(--border-card, #e7e5e4)',
            background: 'transparent',
            color: 'var(--text-secondary, #78716c)',
            fontSize: 15,
            cursor: 'pointer',
            transition: 'all 0.15s ease',
          }}
        >
          Alle Daten löschen
        </button>
      </div>

      {/* Version */}
      <div style={{ textAlign: 'center', padding: '32px 0 0', color: 'var(--text-tertiary, #a8a29e)', fontSize: 12 }}>
        Rhythm v1.0
      </div>
    </div>
  )
}
