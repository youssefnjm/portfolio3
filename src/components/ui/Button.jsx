import { cn } from '../../lib/cn'

const VARIANTS = {
  solid: 'bg-ink text-paper hover:bg-transparent hover:text-ink',
  outline: 'bg-transparent text-ink hover:bg-ink hover:text-paper',
}

/** Hand-drawn button. Renders an <a> when given an href, otherwise a <button>. */
export default function Button({ href, variant = 'solid', className, children, ...rest }) {
  const classes = cn(
    'inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-sketch-sm border-2 border-ink px-5 py-2.5',
    'font-mono text-small font-bold uppercase tracking-[0.1em] transition-colors duration-200',
    VARIANTS[variant],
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
