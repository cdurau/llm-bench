import type { ComponentType } from 'react'
import { ChartIcon, SlidersIcon, SunIcon } from './Icons'

export type Tab = 'heute' | 'woche' | 'einstellungen'

const TABS: { id: Tab; label: string; Icon: ComponentType<{ className?: string }> }[] = [
  { id: 'heute', label: 'Heute', Icon: SunIcon },
  { id: 'woche', label: 'Woche', Icon: ChartIcon },
  { id: 'einstellungen', label: 'Einstellungen', Icon: SlidersIcon },
]

interface BottomNavProps {
  tab: Tab
  onChange: (tab: Tab) => void
}

export function BottomNav({ tab, onChange }: BottomNavProps) {
  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-canvas/90 backdrop-blur-md"
      aria-label="Hauptnavigation"
    >
      <div className="mx-auto flex max-w-md">
        {TABS.map(({ id, label, Icon }) => {
          const active = tab === id
          return (
            <button
              key={id}
              type="button"
              onClick={() => onChange(id)}
              aria-current={active ? 'page' : undefined}
              className={`flex flex-1 flex-col items-center gap-1 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] text-[11px] font-medium transition-colors ${
                active ? 'text-accent' : 'text-ink-soft hover:text-ink'
              }`}
            >
              <Icon className="size-6" />
              {label}
            </button>
          )
        })}
      </div>
    </nav>
  )
}