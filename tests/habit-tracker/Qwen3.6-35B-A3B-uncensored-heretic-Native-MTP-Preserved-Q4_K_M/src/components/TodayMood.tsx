interface TodayMoodProps {
  selectedMood: number | null
  onSelect: (mood: 1 | 2 | 3 | 4 | 5) => void
  note: string
  onNoteChange: (note: string) => void
  onSave: () => void
  hasSaved: boolean
}

const moodEmojis = ['\u{1F625}', '\u{1F61E}', '\u{1F641}', '\u{1F60A}', '\u{1F970}']
const moodLabels = ['Sehr schlecht', 'Schlecht', 'Neutral', 'Gut', 'Sehr gut']
const moodColors = ['var(--color-mood-1)', 'var(--color-mood-2)', 'var(--color-mood-3)', 'var(--color-mood-4)', 'var(--color-mood-5)']

export function TodayMood({ selectedMood, onSelect, note, onNoteChange, onSave, hasSaved }: TodayMoodProps) {
  return (
    <div
      style={{
        background: 'var(--bg-card, #ffffff)',
        border: '1px solid var(--border-card, #e7e5e4)',
        borderRadius: 16,
        padding: 20,
        marginBottom: 16,
      }}
    >
      <h2
        style={{
          fontSize: 15,
          fontWeight: 600,
          color: 'var(--text-secondary, #78716c)',
          textTransform: 'uppercase',
          letterSpacing: '0.05em',
          marginBottom: 16,
          marginTop: 0,
        }}
      >
        Stimmung heute
      </h2>
      <div style={{ display: 'flex', gap: 12, justifyContent: 'center', marginBottom: 16 }}>
        {moodEmojis.map((emoji, i) => (
          <button
            key={i}
            onClick={() => onSelect((i + 1) as 1 | 2 | 3 | 4 | 5)}
            style={{
              width: 56,
              height: 56,
              borderRadius: 12,
              border: selectedMood === i + 1 ? `2px solid ${moodColors[i]}` : '1px solid var(--border-card, #e7e5e4)',
              background: selectedMood === i + 1 ? `${moodColors[i]}20` : 'transparent',
              fontSize: 28,
              cursor: 'pointer',
              transition: 'all 0.15s ease',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
            aria-label={moodLabels[i]}
            type="button"
          >
            {emoji}
          </button>
        ))}
      </div>
      <textarea
        value={note}
        onChange={(e) => onNoteChange(e.target.value)}
        placeholder="Optional: Kurze Notiz..."
        rows={2}
        style={{
          width: '100%',
          padding: 12,
          borderRadius: 8,
          border: '1px solid var(--border-card, #e7e5e4)',
          background: 'var(--bg-input, #fafaf9)',
          color: 'var(--text-primary, #1c1917)',
          fontSize: 14,
          resize: 'none',
          fontFamily: 'inherit',
          boxSizing: 'border-box',
          outline: 'none',
        }}
      />
      <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 12 }}>
        <button
          onClick={onSave}
          disabled={!selectedMood}
          style={{
            padding: '10px 24px',
            borderRadius: 8,
            border: 'none',
            background: selectedMood ? '#1a1a2e' : 'var(--color-surface-hover, #e7e5e4)',
            color: selectedMood ? '#ffffff' : 'var(--text-tertiary, #a8a29e)',
            fontSize: 14,
            fontWeight: 500,
            cursor: selectedMood ? 'pointer' : 'default',
            transition: 'all 0.15s ease',
          }}
          type="button"
        >
          {hasSaved ? 'Gespeichert' : 'Speichern'}
        </button>
      </div>
    </div>
  )
}
