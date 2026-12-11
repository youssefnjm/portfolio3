import { cn } from '../../lib/cn'

/** Small pill label for a tech stack. */
export default function Tag({ className, children }) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-pill border-[1.5px] border-muted px-2.5 py-1 text-[0.6875rem] text-muted',
        className,
      )}
    >
      {children}
    </span>
  )
}
