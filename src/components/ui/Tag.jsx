import { cn } from '../../lib/cn'

const SIZES = {
  md: 'px-3.5 py-1.5 text-small',
  sm: 'px-2.5 py-1 text-[0.6875rem]',
}

/** Pill-shaped label for badges and tech stacks. */
export default function Tag({ size = 'md', dot = false, interactive = false, className, children }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 rounded-pill border-[1.5px] border-muted text-muted',
        SIZES[size],
        interactive && 'transition duration-200 hover:-rotate-2 hover:border-ink hover:text-ink',
        className,
      )}
    >
      {dot && <span aria-hidden="true" className="size-2 rounded-full bg-ok" />}
      {children}
    </span>
  )
}
