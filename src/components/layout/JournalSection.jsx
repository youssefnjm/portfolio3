import { PAGE_COUNT } from '../../data/site'
import { cn } from '../../lib/cn'
import Container from './Container'

const pad = (n) => String(n).padStart(2, '0')

/** Faint hand-drawn marks in the page margins. Decorative only. */
export function MarginDoodles({ left, right }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 select-none">
      <div className="absolute left-4 top-4 size-16 -rotate-3 rounded-tr-[30px] border-2 border-ink/10" />
      <div className="absolute bottom-4 right-4 size-12 -rotate-3 rounded-bl-[30px] border-2 border-ink/10" />
      <div className="absolute left-2 top-1/2 hidden size-4 rotate-[15deg] rounded-full border border-dashed border-ink/15 md:block" />
      <div className="absolute right-2 top-1/3 hidden size-3 rotate-45 border border-ink/15 md:block" />
      {left && <span className="absolute left-2 top-40 hidden font-mono text-4xl text-muted/40 md:block">{left}</span>}
      {right && <span className="absolute right-4 top-1/2 hidden font-mono text-3xl text-muted/30 md:block">{right}</span>}
    </div>
  )
}

/**
 * A journal "page": consistent vertical rhythm, page marker and margin doodles.
 * Every content section after the hero is built from this.
 */
export default function JournalSection({ id, page, doodles = {}, className, children }) {
  return (
    <section id={id} className={cn('relative py-20 md:py-28', className)}>
      <MarginDoodles {...doodles} />
      <Container className="relative">
        {page && (
          <p className="absolute -top-12 right-5 font-mono text-label uppercase text-muted sm:right-8 md:-top-16">
            Page {pad(page)} / {pad(PAGE_COUNT)}
          </p>
        )}
        {children}
      </Container>
    </section>
  )
}
