import type { ReactElement } from 'react'
import { SettingsIcon, TodayIcon, WeekIcon } from './icons'

export type Tab = 'heute' | 'woche' | 'einstellungen'

const TABS: { id: Tab; label: string; Icon: (p: { className?: string }) => ReactElement }[] = [
  { id: 'heute', label: 'Heute', Icon: TodayIcon },
  { id: 'woche', label: 'Woche', Icon: WeekIcon },
  { id: 'einstellungen', label: 'Einstellungen', Icon: SettingsIcon },
]

export function BottomNav({ active, onChange }: { active: Tab; onChange: (t: Tab) => void }) {
  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-surface/95 backdrop-blur-sm"
      aria-label="Hauptnavigation"
    >
      <div className="mx-auto flex w-full max-w-md">
        {TABS.map(({ id, label, Icon }) => {
          const isActive = id === active
          return (
            <button
              key={id}
              type="button"
              onClick={() => onChange(id)}
              aria-current={isActive ? 'page' : undefined}
              className={`flex min-h-14 flex-1 flex-col items-center justify-center gap-1 py-2 text-[11px] font-medium tracking-wide transition-colors ${
                isActive ? 'text-accent-ink' : 'text-ink-soft hover:text-ink'
              }`}
            >
              <Icon className="h-6 w-6" />
              {label}
            </button>
          )
        })}
      </div>
    </nav>
  )
}