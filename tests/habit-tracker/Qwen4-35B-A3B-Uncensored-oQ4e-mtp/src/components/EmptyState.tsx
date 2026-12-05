import type { ReactNode } from 'react'

interface Props {
  icon: ReactNode
  title: string
  text: string
  action?: ReactNode
}

export function EmptyState({ icon, title, text, action }: Props) {
  return (
    <div className="reveal rounded-2xl border border-dashed border-line bg-surface px-6 py-10 text-center">
      <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-accent-soft text-accent">
        {icon}
      </div>
      <h2 className="mt-4 text-lg font-semibold tracking-tight">{title}</h2>
      <p className="mx-auto mt-1.5 max-w-[30ch] text-sm leading-relaxed text-muted">{text}</p>
      {action ? <div className="mt-5">{action}</div> : null}
    </div>
  )
}