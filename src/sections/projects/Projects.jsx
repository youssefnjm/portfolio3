import { useState } from 'react'
import JournalSection from '../../components/layout/JournalSection'
import SectionHeader, { Counter } from '../../components/layout/SectionHeader'
import { Scribble } from '../../components/ui/Paper'
import Reveal from '../../components/ui/Reveal'
import { PROJECT_FILTERS, PROJECTS } from '../../data/projects'
import { SITE } from '../../data/site'
import { cn } from '../../lib/cn'
import ProjectCard from './ProjectCard'

export default function Projects() {
  const [filter, setFilter] = useState('all')
  const visible = PROJECTS.filter((p) => filter === 'all' || p.category === filter)

  return (
    <JournalSection id="projects" page={3} doodles={{ left: '}' }}>
      <SectionHeader
        eyebrow="Chapter 02 · Portfolio"
        title={
          <>
            Selected <Scribble>Works</Scribble>
            <Counter value={visible.length} />
          </>
        }
        aside="Four years of notebooks, bugs and shipped ideas. From full-stack apps to servers I hardened by hand."
      />

      <Reveal role="group" aria-label="Filter projects" className="-mt-2 mb-14 flex flex-wrap gap-2.5 md:mb-16">
        {PROJECT_FILTERS.map(({ key, label }) => (
          <button
            key={key}
            type="button"
            aria-pressed={filter === key}
            onClick={() => setFilter(key)}
            className={cn(
              'min-h-11 cursor-pointer rounded-pill border-[1.5px] px-4.5 py-2 font-mono text-small uppercase tracking-[0.06em] transition-colors duration-200',
              filter === key
                ? 'border-ink bg-ink text-paper'
                : 'border-muted text-muted hover:border-ink hover:bg-ink hover:text-paper',
            )}
          >
            {label}
          </button>
        ))}
      </Reveal>

      <div className="grid gap-x-12 gap-y-16 md:grid-cols-2">
        {visible.map((project, index) => (
          <ProjectCard key={project.name} project={project} index={index} />
        ))}
      </div>

      <p className="mt-20 text-center font-hand text-hand-lg font-semibold text-muted">
        …and more on{' '}
        <a
          href={SITE.github}
          target="_blank"
          rel="noopener noreferrer"
          className="text-ink underline decoration-wavy decoration-1 underline-offset-[6px] hover:opacity-70"
        >
          GitHub ↗
        </a>
      </p>
    </JournalSection>
  )
}
