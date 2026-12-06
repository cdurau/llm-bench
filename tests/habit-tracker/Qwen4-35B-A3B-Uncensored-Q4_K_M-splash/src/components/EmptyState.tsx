import type { ReactNode } from 'react'

export default function EmptyState({
  icon,
  title,
  hint,
  action,
}: {
  icon: ReactNode
  title: string
  hint: string
  action?: ReactNode
}) {
  return (
    <div className="fade-up flex flex-col items-center gap-3 rounded-2xl border border-line bg-card px-6 py-10 text-center shadow-[0_1px_3px_rgba(0,0,0,0.03)]">
      <div className="flex size-12 items-center justify-center rounded-full bg-accent-soft text-accent">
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
          {icon}
        </svg>
      </div>
      <p className="text-base font-semibold">{title}</p>
      <p className="max-w-[280px] text-sm leading-relaxed text-muted">{hint}</p>
      {action}
    </div>
  )
}
