interface Props {
  title: string
  text: string
  actionLabel?: string
  onAction?: () => void
}

/** Ruhiger Leerzustand mit dezenter Strichzeichnung. */
export default function EmptyState({ title, text, actionLabel, onAction }: Props) {
  return (
    <div className="rise rounded-xl border border-line bg-surface px-6 py-10 text-center dark:border-night-line dark:bg-night-surface">
      <svg
        width="72"
        height="72"
        viewBox="0 0 72 72"
        fill="none"
        aria-hidden="true"
        className="mx-auto mb-5"
      >
        <circle cx="36" cy="36" r="26" stroke="#d8d6d0" strokeWidth="1.5" />
        <path
          d="M25 38c4-6 8 4 12-2s7 2 10-3"
          stroke="#a8a49c"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <circle cx="52" cy="22" r="5" fill="#edf3ec" stroke="#c9d8c8" strokeWidth="1" />
      </svg>
      <h2 className="text-base font-semibold text-ink-strong dark:text-night-ink">{title}</h2>
      <p className="mx-auto mt-1.5 max-w-60 text-sm text-muted dark:text-night-muted">{text}</p>
      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="mt-6 min-h-11 rounded-md bg-ink-strong px-5 text-sm font-medium text-white transition-transform active:scale-[0.98] dark:bg-night-ink dark:text-night-canvas"
        >
          {actionLabel}
        </button>
      )}
    </div>
  )
}
