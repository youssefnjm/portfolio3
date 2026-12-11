import { cn } from '../../lib/cn'
import { pad2 } from '../../lib/format'
import Reveal from '../ui/Reveal'

/** Small uppercase chapter label preceded by a short rule. */
export function Eyebrow({ className, children }) {
  return (
    <p className={cn('flex items-center gap-4 font-mono text-label uppercase text-muted', className)}>
      <span aria-hidden="true" className="h-px w-8 shrink-0 bg-muted" />
      {children}
    </p>
  )
}

/** "(04)" style counter set next to a heading. */
export function Counter({ value }) {
  return (
    <sup className="ml-2 inline-block -translate-y-[1.2em] font-mono text-[0.28em] font-bold tracking-normal text-muted">
      ({pad2(value)})
    </sup>
  )
}

/** Chapter eyebrow + display heading, with an optional side note. */
export default function SectionHeader({ eyebrow, title, aside, className }) {
  return (
    <Reveal
      as="header"
      className={cn('mb-12 flex flex-wrap items-end justify-between gap-x-10 gap-y-6 md:mb-16', className)}
    >
      <div>
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 className="mt-5 font-display text-h2 text-ink">{title}</h2>
      </div>
      {aside && <p className="max-w-[21rem] text-small leading-[1.8] text-muted">{aside}</p>}
    </Reveal>
  )
}
