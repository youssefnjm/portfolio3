import JournalSection from '../components/layout/JournalSection'
import SectionHeader from '../components/layout/SectionHeader'
import { Scribble, Tape } from '../components/ui/Paper'
import Reveal from '../components/ui/Reveal'
import { STACK_PAGES } from '../data/skills'

/** A torn-out notebook page with a checklist. Line height matches the 34px ruling. */
function StackPage({ page, index }) {
  return (
    <Reveal
      as="article"
      delay={(index % 3) * 0.08}
      className="relative transition-transform duration-300 nth-[3n+1]:-rotate-[1.2deg] nth-[3n+2]:rotate-[0.9deg] nth-[3n]:-rotate-[0.5deg] hover:rotate-0 hover:-translate-y-1.5 lg:nth-[3n+2]:mt-6"
    >
      <Tape className="-top-3.5 left-1/2 h-6.5 w-21 -translate-x-1/2 -rotate-3" />
      <div className="inverse relative h-full min-h-70 rounded-sketch border-3 border-paper bg-paper bg-ruled py-8.5 pl-11.5 pr-6.5 shadow-sketch [--rule:34px]">
        <span aria-hidden="true" className="absolute inset-y-0 left-7.5 w-0.5 bg-stamp/50" />
        <p className="mb-2 font-mono text-label uppercase tracking-[0.18em] text-muted">
          {page.subtitle} · {String(index + 1).padStart(2, '0')}
        </p>
        <h3 className="mb-3.5 font-display text-[1.75rem] leading-[34px] tracking-[-0.02em] text-ink">{page.category}</h3>
        <ul>
          {page.items.map((item) => (
            <li key={item} className="group flex items-center gap-2.5 font-serif text-lg leading-[34px] text-ink">
              <span
                aria-hidden="true"
                className="size-3.25 shrink-0 rounded-[3px_6px_3px_5px] border-2 border-current transition duration-200 group-hover:rotate-12 group-hover:scale-115 group-hover:border-note group-hover:bg-note"
              />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </Reveal>
  )
}

export default function Skills() {
  return (
    <JournalSection id="stack" page={4} doodles={{ left: '</>' }}>
      <SectionHeader
        eyebrow="Chapter 03 · Toolbox"
        title={
          <>
            Stack &amp; <Scribble>Tools</Scribble>
          </>
        }
        aside="The notebook pages I flip through most. Picked for speed, clarity and because I actually enjoy using them."
      />
      <div className="grid gap-x-9 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {STACK_PAGES.map((page, index) => (
          <StackPage key={page.category} page={page} index={index} />
        ))}
      </div>
    </JournalSection>
  )
}
