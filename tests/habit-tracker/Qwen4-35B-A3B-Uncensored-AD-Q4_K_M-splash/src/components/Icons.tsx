interface IconProps {
  className?: string
}

export function PulseMark({ className }: IconProps) {
  return (
    <svg viewBox="0 0 100 100" className={className} fill="none" aria-hidden="true">
      <polyline
        points="14,55 30,55 40,34 52,74 62,44 70,55 86,55"
        stroke="currentColor"
        strokeWidth={8}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function SunIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="4.25" />
      <path d="M12 2.75v1.75M12 19.5v1.75M2.75 12h1.75M19.5 12h1.75M5.6 5.6l1.25 1.25M17.15 17.15l1.25 1.25M18.4 5.6l-1.25 1.25M6.85 17.15l-1.25 1.25" />
    </svg>
  )
}

export function ChartIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={2.25}
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M5 20v-8M12 20V4.5M19 20v-5.5" />
    </svg>
  )
}

export function SlidersIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M4 7.5h16M4 16.5h16" />
      <circle cx="15" cy="7.5" r="2.4" fill="var(--canvas)" />
      <circle cx="9" cy="16.5" r="2.4" fill="var(--canvas)" />
    </svg>
  )
}

export function PlusIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M12 5v14M5 12h14" />
    </svg>
  )
}

export function CheckIcon({ className, done }: IconProps & { done?: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={3}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path
        d="M5 12.5l4.5 4.5L19 7.5"
        pathLength={1}
        className={done ? 'check-path is-done' : 'check-path opacity-0'}
      />
    </svg>
  )
}

export function FlameIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M12 2.6c.6 2.9-.5 4.7-1.9 6.2-1.5 1.6-3.1 3.2-3.1 5.9a5 5 0 0 0 10 0c0-1.7-.7-3.1-1.6-4.3-.4 1-1 1.8-1.9 2.3.5-3-.3-7-1.5-10.1Z" />
    </svg>
  )
}

export function PencilIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 20h8" />
      <path d="M16.4 3.9a2.1 2.1 0 0 1 3 3L7.6 18.7 3.5 20l1.3-4.1L16.4 3.9Z" />
    </svg>
  )
}

export function XIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  )
}