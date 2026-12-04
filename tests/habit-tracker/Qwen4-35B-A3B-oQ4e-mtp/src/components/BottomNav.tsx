import type { ReactNode } from 'react'
import type { Tab } from '../types'

interface Props {
  tab: Tab
  onChange: (tab: Tab) => void
}

const items: { id: Tab; label: string; icon: (active: boolean) => ReactNode }[] = [
  {
    id: 'today',
    label: 'Heute',
    icon: (active) => (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={active ? 2.2 : 1.7} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <path d="m8.5 12.2 2.4 2.4 4.6-5" />
      </svg>
    ),
  },
  {
    id: 'week',
    label: 'Woche',
    icon: (active) => (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={active ? 2.2 : 1.7} strokeLinecap="round" aria-hidden="true">
        <path d="M5 20V12" />
        <path d="M10 20V6" />
        <path d="M15 20v-9" />
        <path d="M20 20V9" />
      </svg>
    ),
  },
  {
    id: 'settings',
    label: 'Einstellungen',
    icon: (active) => (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={active ? 2.2 : 1.7} strokeLinecap="round" aria-hidden="true">
        <path d="M4 8h10" />
        <path d="M18 8h2" />
        <circle cx="16" cy="8" r="2" />
        <path d="M4 16h2" />
        <path d="M10 16h10" />
        <circle cx="8" cy="16" r="2" />
      </svg>
    ),
  },
]

export default function BottomNav({ tab, onChange }: Props) {
  return (
    <nav
      aria-label="Hauptnavigation"
      className="fixed inset-x-0 bottom-0 z-20 border-t border-line bg-surface/90 backdrop-blur-md dark:border-night-line dark:bg-night-surface/90"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      <ul className="mx-auto flex max-w-md">
        {items.map((item) => {
          const active = tab === item.id
          return (
            <li key={item.id} className="flex-1">
              <button
                type="button"
                onClick={() => onChange(item.id)}
                aria-current={active ? 'page' : undefined}
                className={`flex min-h-14 w-full flex-col items-center justify-center gap-1 py-2 text-[11px] font-medium tracking-wide transition-colors ${
                  active
                    ? 'text-ink-strong dark:text-night-ink'
                    : 'text-muted dark:text-night-muted'
                }`}
              >
                {item.icon(active)}
                <span>{item.label}</span>
              </button>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
