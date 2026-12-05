import type { ComponentType } from 'react'
import type { Tab } from '../types'
import { CalendarCheckIcon, ChartIcon, GearIcon } from './icons'

interface Props {
  tab: Tab
  onChange: (tab: Tab) => void
}

const ITEMS: { id: Tab; label: string; icon: ComponentType<{ className?: string }> }[] = [
  { id: 'today', label: 'Heute', icon: CalendarCheckIcon },
  { id: 'week', label: 'Woche', icon: ChartIcon },
  { id: 'settings', label: 'Einstellungen', icon: GearIcon },
]

export function BottomNav({ tab, onChange }: Props) {
  return (
    <nav
      aria-label="Hauptnavigation"
      className="fixed inset-x-0 bottom-0 z-10 border-t border-line bg-surface/90 backdrop-blur-md"
    >
      <div className="mx-auto grid max-w-md grid-cols-3 gap-1 px-3 pt-1.5 pb-[max(0.5rem,env(safe-area-inset-bottom))]">
        {ITEMS.map(({ id, label, icon: Icon }) => {
          const active = tab === id
          return (
            <button
              key={id}
              type="button"
              onClick={() => onChange(id)}
              aria-current={active ? 'page' : undefined}
              className={`flex min-h-[52px] flex-col items-center justify-center gap-1 rounded-xl py-1 text-[11px] font-medium transition-colors ${
                active ? 'text-accent' : 'text-muted'
              }`}
            >
              <Icon className="h-[22px] w-[22px]" />
              {label}
            </button>
          )
        })}
      </div>
    </nav>
  )
}