import { cn } from '../../lib/cn'

/** Hand-drawn ink button. Renders an <a> when given an href, otherwise a <button>. */
export default function Button({ href, className, children, ...rest }) {
  const classes = cn(
    'inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-sketch-sm border-2 border-ink px-5 py-2.5',
    'bg-ink font-mono text-small font-bold uppercase tracking-widest text-paper transition-colors duration-200',
    'hover:bg-transparent hover:text-ink active:translate-y-0.5',
    className,
  )
  if (href) {
    return (
      <a href={href} className={classes} {...rest}>
        {children}
      </a>
    )
  }
  return (
    <button type="button" className={classes} {...rest}>
      {children}
    </button>
  )
}

/** Small bold mono link ("GitHub ↗", "Back to page one ↑"): the page's secondary action style. */
export function TextLink({ className, children, ...rest }) {
  return (
    <a
      className={cn(
        'font-mono text-small font-bold uppercase tracking-widest text-ink transition-opacity hover:opacity-60',
        className,
      )}
      {...rest}
    >
      {children}
    </a>
  )
}

/** Inline link with a wavy, hand-drawn underline. */
export function WavyLink({ className, children, ...rest }) {
  return (
    <a
      className={cn(
        'inline-flex min-h-11 items-center text-base text-ink underline decoration-wavy decoration-1 underline-offset-[6px] transition-opacity hover:opacity-70',
        className,
      )}
      {...rest}
    >
      {children}
    </a>
  )
}
