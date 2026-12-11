import { TICKER_ITEMS } from '../../data/skills'
import { cn } from '../../lib/cn'

/** Endless, slightly tilted band of technologies. Two identical halves loop seamlessly. */
export default function Ticker() {
  const items = [...TICKER_ITEMS, ...TICKER_ITEMS]
  return (
    <div aria-hidden="true" className="group w-full -rotate-1 scale-x-[1.03] overflow-hidden border-y-2 border-dashed border-ink/25 bg-page py-3.5">
      <div className="flex w-max animate-marquee font-display group-hover:[animation-play-state:paused] text-xl uppercase tracking-[-0.01em] sm:text-[1.625rem]">
        {items.map((tech, i) => (
          <span key={i} className={cn('flex shrink-0 items-center whitespace-nowrap', i % 2 ? 'text-note-ink' : 'text-ink')}>
            {tech}
            <span className="px-5 text-ink">✦</span>
          </span>
        ))}
      </div>
    </div>
  )
}
