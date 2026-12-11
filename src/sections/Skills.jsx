import { useState } from 'react'
import JournalSection from '../components/layout/JournalSection'
import SectionHeader, { Counter } from '../components/layout/SectionHeader'
import Chip, { ChipGroup } from '../components/ui/Chip'
import { Scribble } from '../components/ui/Paper'
import Reveal from '../components/ui/Reveal'
import ToolIcon from '../components/ui/ToolIcon'
import { STACK_PAGES, TOOL_SYMBOLS } from '../data/skills'
import { cn } from '../lib/cn'

/** One fill per group, built from journal colours so it works in both themes. Order follows STACK_PAGES. */
const GROUPS = [
  { fill: 'bg-note', text: 'text-night' },
  { fill: 'bg-stamp/20', text: 'text-ink' },
  { fill: 'bg-ok/20', text: 'text-ink' },
  { fill: 'bg-ink', text: 'text-page' },
  { fill: 'bg-paper-alt bg-[repeating-linear-gradient(135deg,transparent_0_7px,var(--line)_7px_9px)]', text: 'text-ink' },
  { fill: 'bg-paper border-dashed', text: 'text-ink' },
]

// A tool listed in two groups (TypeScript, SQL, Bash) appears once, in the first group.
const seen = new Set()
const ELEMENTS = STACK_PAGES.flatMap((page, group) =>
  page.items
    .filter((item) => !seen.has(item) && seen.add(item))
    .map((name) => ({ name, group, symbol: TOOL_SYMBOLS[name] ?? name.slice(0, 2) })),
)

function ElementTile({ element, number, active }) {
  const { name, group, symbol } = element
  return (
    <Reveal as="li" delay={((number - 1) % 8) * 0.03}>
      <div
        title={`${name} · ${STACK_PAGES[group].category}`}
        className={cn(
          'flex aspect-square flex-col justify-between rounded-sketch-sm border-2 border-ink p-2.5 shadow-sketch-sm transition duration-300 hover:-translate-y-1 hover:-rotate-3 hover:shadow-sketch',
          GROUPS[group].fill,
          GROUPS[group].text,
          active !== null && active !== group && 'opacity-20 saturate-0',
          active === group && '-translate-y-1 -rotate-2 shadow-sketch',
        )}
      >
        <div aria-hidden="true" className="flex items-start justify-between font-mono text-micro leading-none opacity-75">
          <span>{number}</span>
          <ToolIcon name={name} className="size-3.5" />
        </div>
        <span aria-hidden="true" className="font-display text-[2.125rem] leading-none tracking-[-0.03em]">
          {symbol}
        </span>
        <span className="truncate font-mono text-micro uppercase leading-tight tracking-[0.02em]">{name}</span>
      </div>
    </Reveal>
  )
}

export default function Skills() {
  // Group lit up by the legend (hover, focus or tap); null shows every group.
  const [active, setActive] = useState(null)

  return (
    <JournalSection id="stack" page={4} doodles={{ left: '</>' }}>
      <SectionHeader
        eyebrow="Chapter 03 · Toolbox"
        title={
          <>
            Stack &amp; <Scribble>Tools</Scribble>
            <Counter value={ELEMENTS.length} />
          </>
        }
        aside="My periodic table: the elements every project of mine is built from. Point at a group to light it up."
      />

      <ChipGroup label="Highlight a group">
        {STACK_PAGES.map((page, group) => (
          <Chip
            key={page.category}
            title={page.subtitle}
            pressed={active === group}
            onMouseEnter={() => setActive(group)}
            onMouseLeave={() => setActive(null)}
            onFocus={() => setActive(group)}
            onBlur={() => setActive(null)}
            onClick={() => setActive((current) => (current === group ? null : group))}
          >
            <span aria-hidden="true" className={cn('size-3.5 rounded-[3px] border-[1.5px] border-current', GROUPS[group].fill)} />
            {page.category}
          </Chip>
        ))}
      </ChipGroup>

      <ol className="grid grid-cols-3 gap-2.5 sm:grid-cols-5 lg:grid-cols-8 lg:gap-3">
        {ELEMENTS.map((element, index) => (
          <ElementTile key={element.name} element={element} number={index + 1} active={active} />
        ))}
        <li className="col-span-3 flex items-center justify-center p-2 text-center font-hand text-hand-lg text-muted sm:col-span-5 lg:col-span-2">
          …and counting
        </li>
      </ol>
    </JournalSection>
  )
}
