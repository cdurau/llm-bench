import { useState } from 'react'

const defaultColors = ['#6366f1', '#8b5cf6', '#ec4899', '#f43f5e', '#f97316', '#eab308', '#22c55e', '#14b8a6', '#3b82f6', '#06b6d4']
const defaultEmojis = ['\u{1F3CB}\u{FE0F}', '\u{1F3F3}\u{FE0F}', '\u{1F48B}', '\u{1F3CE}\u{FE0F}', '\u{1F9BF}', '\u{1F4AA}', '\u{1F3D3}\u{FE0F}', '\u{1F3C3}', '\u{2728}', '\u{1F4AA}', '\u{1F9AF}', '\u{1F438}']

interface AddHabitFormProps {
  onAdd: (name: string, emoji: string, color: string) => void
}

export function AddHabitForm({ onAdd }: AddHabitFormProps) {
  const [show, setShow] = useState(false)
  const [name, setName] = useState('')
  const [emoji, setEmoji] = useState(defaultEmojis[0])
  const [color, setColor] = useState(defaultColors[0])
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark'

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (name.trim()) {
      onAdd(name.trim(), emoji, color)
      setName('')
      setShow(false)
    }
  }

  if (!show) {
    return (
      <button
        onClick={() => setShow(true)}
        style={{
          width: '100%',
          padding: '16px 20px',
          background: 'transparent',
          border: `2px dashed ${isDark ? 'var(--border-card, #292524)' : 'var(--border-subtle, #d6d3d1)'}`,
          borderRadius: 14,
          color: isDark ? 'var(--text-tertiary, #78716c)' : 'var(--text-secondary, #a8a29e)',
          fontSize: 15,
          cursor: 'pointer',
          transition: 'all 0.15s ease',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 8,
        }}
        type="button"
      >
        <span style={{ fontSize: 20 }}>+</span>
        Neue Gewohnheit
      </button>
    )
  }

  return (
    <div
      style={{
        background: 'var(--bg-card, #ffffff)',
        border: '1px solid var(--border-card, #e7e5e4)',
        borderRadius: 16,
        padding: 20,
      }}
    >
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: 16 }}>
          <label
            style={{
              display: 'block',
              fontSize: 13,
              fontWeight: 500,
              color: 'var(--text-secondary, #78716c)',
              marginBottom: 8,
              textTransform: 'uppercase',
              letterSpacing: '0.04em',
            }}
          >
            Name
          </label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            autoFocus
            style={{
              width: '100%',
              padding: '12px 16px',
              borderRadius: 8,
              border: '1px solid var(--border-card, #e7e5e4)',
              background: 'var(--bg-input, #fafaf9)',
              color: 'var(--text-primary, #1c1917)',
              fontSize: 16,
              fontFamily: 'inherit',
              outline: 'none',
              boxSizing: 'border-box',
            }}
          />
        </div>

        <div style={{ marginBottom: 16 }}>
          <label
            style={{
              display: 'block',
              fontSize: 13,
              fontWeight: 500,
              color: 'var(--text-secondary, #78716c)',
              marginBottom: 8,
              textTransform: 'uppercase',
              letterSpacing: '0.04em',
            }}
          >
            Icon
          </label>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {defaultEmojis.map((e, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setEmoji(e)}
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 10,
                  border: emoji === e ? '2px solid #6366f1' : '1px solid var(--border-card, #e7e5e4)',
                  background: emoji === e ? '#6366f115' : 'transparent',
                  fontSize: 22,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {e}
              </button>
            ))}
          </div>
        </div>

        <div style={{ marginBottom: 20 }}>
          <label
            style={{
              display: 'block',
              fontSize: 13,
              fontWeight: 500,
              color: 'var(--text-secondary, #78716c)',
              marginBottom: 8,
              textTransform: 'uppercase',
              letterSpacing: '0.04em',
            }}
          >
            Farbe
          </label>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {defaultColors.map((c, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setColor(c)}
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 10,
                  border: color === c ? '2px solid #1c1917' : '2px solid transparent',
                  background: c,
                  cursor: 'pointer',
                  outline: color === c ? `2px solid ${isDark ? 'var(--border-subtle, #44403c)' : 'var(--border-subtle, #d6d3d1)'}` : 'none',
                  outlineOffset: 2,
                }}
              />
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', gap: 10 }}>
          <button
            type="submit"
            style={{
              flex: 1,
              padding: '12px 20px',
              borderRadius: 8,
              border: 'none',
              background: '#1a1a2e',
              color: '#ffffff',
              fontSize: 15,
              fontWeight: 500,
              cursor: 'pointer',
              transition: 'opacity 0.15s ease',
            }}
          >
            Erstellen
          </button>
          <button
            type="button"
            onClick={() => setShow(false)}
            style={{
              padding: '12px 20px',
              borderRadius: 8,
              border: '1px solid var(--border-card, #e7e5e4)',
              background: 'transparent',
              color: 'var(--text-secondary, #78716c)',
              fontSize: 15,
              cursor: 'pointer',
            }}
          >
            Abbrechen
          </button>
        </div>
      </form>
    </div>
  )
}
