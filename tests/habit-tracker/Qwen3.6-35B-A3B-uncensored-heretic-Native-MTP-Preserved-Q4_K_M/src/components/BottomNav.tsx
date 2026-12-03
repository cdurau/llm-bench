interface BottomNavProps {
  activeTab: 'today' | 'week' | 'settings'
  onChange: (tab: 'today' | 'week' | 'settings') => void
}

export function BottomNav({ activeTab, onChange }: BottomNavProps) {
  const tabs = [
    { id: 'today' as const, label: 'Heute', icon: '\u2B50' },
    { id: 'week' as const, label: 'Woche', icon: '\u{1F4CA}' },
    { id: 'settings' as const, label: 'Mehr', icon: '\u2699\uFE0F' },
  ]

  return (
    <nav
      style={{
        position: 'sticky',
        bottom: 0,
        maxWidth: 430,
        margin: '0 auto',
        background: 'var(--bg-nav, #ffffffee)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        borderTop: '1px solid var(--border-card, #e7e5e4)',
        display: 'flex',
        justifyContent: 'space-around',
        padding: '8px 0 max(8px, env(safe-area-inset-bottom))',
        zIndex: 100,
      }}
    >
      {tabs.map((tab) => {
        const active = activeTab === tab.id
        return (
          <button
            key={tab.id}
            onClick={() => onChange(tab.id)}
            style={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 2,
              padding: '8px 0',
              border: 'none',
              background: 'transparent',
              cursor: 'pointer',
              color: active ? 'var(--color-active, #1a1a2e)' : 'var(--text-tertiary, #a8a29e)',
              fontSize: 11,
              fontWeight: active ? 600 : 400,
              transition: 'color 0.15s ease',
              WebkitTapHighlightColor: 'transparent',
            }}
          >
            <span style={{ fontSize: 20, lineHeight: 1 }}>{tab.icon}</span>
            <span>{tab.label}</span>
          </button>
        )
      })}
    </nav>
  )
}
