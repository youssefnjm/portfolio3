import { cn } from '../../lib/cn'
import Reveal from './Reveal'

/** Pill toggle button (filters, legends). Same shape and border as Tag; ink-filled while pressed. */
export default function Chip({ pressed = false, className, children, ...rest }) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      className={cn(
        'inline-flex min-h-11 cursor-pointer items-center gap-2.5 rounded-pill border-[1.5px] px-4.5 py-2 font-mono text-small uppercase tracking-widest transition-colors duration-200',
        pressed ? 'border-ink bg-ink text-paper' : 'border-muted text-muted hover:border-ink hover:text-ink',
        className,
      )}
      {...rest}
    >
      {children}
    </button>
  )
}

/** The row of chips under a section header; `label` names the group for screen readers. */
export function ChipGroup({ label, children }) {
  return (
    <Reveal role="group" aria-label={label} className="-mt-2 mb-14 flex flex-wrap gap-2.5 md:mb-16">
      {children}
    </Reveal>
  )
}
