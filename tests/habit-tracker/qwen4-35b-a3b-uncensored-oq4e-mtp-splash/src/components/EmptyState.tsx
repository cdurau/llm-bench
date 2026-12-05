import type { ReactNode } from 'react'

export function EmptyState({
  title,
  hint,
  action,
}: {
  title: string
  hint: string
  action?: ReactNode
}) {
  return (
    <div className="animate-rise rounded-2xl border border-line bg-surface px-6 py-10 text-center">
      <svg
        className="mx-auto mb-4 h-12 w-12 text-ink-soft"
        viewBox="0 0 48 48"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.6}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
      >
        <rect x="6" y="10" width="36" height="30" rx="6" />
        <path d="M6 18h36" />
        <path d="M16 27h9M16 33h14" />
        <circle cx="36" cy="12" r="6" fill="var(--accent-soft)" stroke="none" />
        <path d="M33.5 12l1.8 1.8 3.2-3.6" stroke="var(--accent)" strokeWidth={2} />
      </svg>
      <p className="text-base font-semibold tracking-tight">{title}</p>
      <p className="mt-1 text-sm text-ink-soft">{hint}</p>
      {action ? <div className="mt-5 flex justify-center">{action}</div> : null}
    </div>
  )
}