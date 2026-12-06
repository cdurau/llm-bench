import { PlusIcon, PulseMark } from './Icons'

interface EmptyStateProps {
  title: string
  text: string
  actionLabel?: string
  onAction?: () => void
}

export function EmptyState({ title, text, actionLabel, onAction }: EmptyStateProps) {
  return (
    <div className="card rise mt-6 flex flex-col items-center px-6 py-10 text-center">
      <div className="grid size-16 place-items-center rounded-2xl bg-accent-soft">
        <PulseMark className="size-9 text-accent" />
      </div>
      <h2 className="mt-5 font-serif text-xl tracking-tight">{title}</h2>
      <p className="mt-1.5 max-w-60 text-sm text-ink-soft">{text}</p>
      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="mt-6 inline-flex h-11 cursor-pointer items-center gap-2 rounded-xl bg-ink px-5 text-sm font-medium text-canvas transition-transform hover:bg-ink/90 active:scale-[0.98]"
        >
          <PlusIcon className="size-4" />
          {actionLabel}
        </button>
      )}
    </div>
  )
}