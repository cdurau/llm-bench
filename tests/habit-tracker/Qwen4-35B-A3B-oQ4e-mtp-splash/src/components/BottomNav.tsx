import type { ComponentType } from 'react'

export type Tab = 'today' | 'week' | 'settings'

interface BottomNavProps {
  tab: Tab
  onChange: (tab: Tab) => void
}

function TodayIcon() {
  return (
    <svg
      className="h-6 w-6"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <circle cx="12" cy="12" r="9" />
      <path d="m8.5 12.5 2.5 2.5 5-6" />
    </svg>
  )
}

function WeekIcon() {
  return (
    <svg
      className="h-6 w-6"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      aria-hidden
    >
      <path d="M5 20v-7" />
      <path d="M12 20V5" />
      <path d="M19 20v-4" />
    </svg>
  )
}

function SettingsIcon() {
  return (
    <svg
      className="h-6 w-6"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      aria-hidden
    >
      <path d="M4 8h9" />
      <path d="M19 8h1" />
      <circle cx="16" cy="8" r="2.2" />
      <path d="M4 16h1" />
      <path d="M11 16h9" />
      <circle cx="8" cy="16" r="2.2" />
    </svg>
  )
}

interface NavItem {
  id: Tab
  label: string
  Icon: ComponentType
}

const ITEMS: NavItem[] = [
  { id: 'today', label: 'Heute', Icon: TodayIcon },
  { id: 'week', label: 'Woche', Icon: WeekIcon },
  { id: 'settings', label: 'Einstellungen', Icon: SettingsIcon },
]

export default function BottomNav({ tab, onChange }: BottomNavProps) {
  return (
    <nav
      aria-label="Hauptnavigation"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-card/90 pb-[env(safe-area-inset-bottom)] backdrop-blur-md"
    >
      <div className="mx-auto flex w-full max-w-md items-stretch gap-1 px-3 py-1.5">
        {ITEMS.map(({ id, label, Icon }) => {
          const active = tab === id
          return (
            <button
              key={id}
              type="button"
              onClick={() => onChange(id)}
              aria-current={active ? 'page' : undefined}
              className={`focus-ring flex min-h-12 flex-1 flex-col items-center justify-center gap-0.5 rounded-xl py-1.5 text-[11px] font-medium transition-colors ${
                active ? 'text-accent' : 'text-muted hover:text-ink'
              }`}
            >
              <Icon />
              <span>{label}</span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}
