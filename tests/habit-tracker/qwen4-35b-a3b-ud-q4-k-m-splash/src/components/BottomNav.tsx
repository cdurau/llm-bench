import { TodayIcon, WeekIcon, SettingsIcon } from './icons'

export type Tab = 'today' | 'week' | 'settings'

interface Props {
  tab: Tab
  onChange: (tab: Tab) => void
}

const items: Array<{ id: Tab; label: string; Icon: typeof TodayIcon }> = [
  { id: 'today', label: 'Heute', Icon: TodayIcon },
  { id: 'week', label: 'Woche', Icon: WeekIcon },
  { id: 'settings', label: 'Einstellungen', Icon: SettingsIcon },
]

export default function BottomNav({ tab, onChange }: Props) {
  return (
    <nav
      aria-label="Hauptnavigation"
      className="fixed inset-x-0 bottom-0 z-20 border-t border-line bg-surface/95 backdrop-blur-sm dark:border-line-dark dark:bg-surface-dark/95"
    >
      <div className="mx-auto flex max-w-md">
        {items.map(({ id, label, Icon }) => {
          const active = tab === id
          return (
            <button
              key={id}
              type="button"
              onClick={() => onChange(id)}
              aria-current={active ? 'page' : undefined}
              className={`flex min-h-[60px] flex-1 flex-col items-center justify-center gap-1 py-2 text-[11px] font-medium tracking-wide transition-colors ${
                active ? 'text-accent dark:text-accent-dark' : 'text-ink-faint dark:text-ink-faint-dark'
              }`}
            >
              <Icon className="h-6 w-6" />
              <span>{label}</span>
            </button>
          )
        })}
      </div>
      <div style={{ height: 'env(safe-area-inset-bottom)' }} />
    </nav>
  )
}