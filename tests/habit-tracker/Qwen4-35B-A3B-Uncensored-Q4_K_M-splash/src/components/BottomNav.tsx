import type { ReactNode } from 'react'

export type Tab = 'today' | 'week' | 'settings'

const ITEMS: { tab: Tab; label: string; icon: ReactNode }[] = [
  {
    tab: 'today',
    label: 'Heute',
    icon: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="m8.5 12.3 2.3 2.3 4.7-5.2" />
      </>
    ),
  },
  {
    tab: 'week',
    label: 'Woche',
    icon: (
      <>
        <path d="M5.5 19.5v-7" />
        <path d="M12 19.5V5.5" />
        <path d="M18.5 19.5v-10" />
      </>
    ),
  },
  {
    tab: 'settings',
    label: 'Einstellungen',
    icon: (
      <>
        <path d="M4 8h9" />
        <path d="M19 8h1" />
        <circle cx="16" cy="8" r="2.4" />
        <path d="M4 16h1" />
        <path d="M11 16h9" />
        <circle cx="8" cy="16" r="2.4" />
      </>
    ),
  },
]

export default function BottomNav({
  tab,
  onChange,
}: {
  tab: Tab
  onChange: (tab: Tab) => void
}) {
  return (
    <nav
      aria-label="Hauptnavigation"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-card/90 backdrop-blur-md"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      <div className="mx-auto flex w-full max-w-[430px]">
        {ITEMS.map((item) => {
          const active = tab === item.tab
          return (
            <button
              key={item.tab}
              type="button"
              onClick={() => onChange(item.tab)}
              aria-current={active ? 'page' : undefined}
              className={`flex min-h-[56px] flex-1 cursor-pointer flex-col items-center justify-center gap-1 rounded-lg px-2 py-2 text-[11px] font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                active ? 'text-accent' : 'text-muted'
              }`}
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden
              >
                {item.icon}
              </svg>
              {item.label}
            </button>
          )
        })}
      </div>
    </nav>
  )
}
