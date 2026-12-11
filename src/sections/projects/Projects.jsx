import { useState } from 'react'
import JournalSection from '../../components/layout/JournalSection'
import SectionHeader, { Counter } from '../../components/layout/SectionHeader'
import Chip, { ChipGroup } from '../../components/ui/Chip'
import { Scribble } from '../../components/ui/Paper'
import { PROJECT_FILTERS, PROJECTS } from '../../data/projects'
import { SITE } from '../../data/site'
import { NEW_TAB } from '../../lib/links'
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

      <ChipGroup label="Filter projects">
        {PROJECT_FILTERS.map(({ key, label }) => (
          <Chip key={key} pressed={filter === key} onClick={() => setFilter(key)}>
            {label}
          </Chip>
        ))}
      </ChipGroup>

      <div className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((project, index) => (
          <ProjectCard key={project.name} project={project} index={index} />
        ))}
      </div>

      <p className="mt-20 text-center font-hand text-hand-lg text-muted">
        …and more on{' '}
        <a
          href={SITE.github}
          {...NEW_TAB}
          className="text-ink underline decoration-wavy decoration-1 underline-offset-[6px] hover:opacity-70"
        >
          GitHub ↗
        </a>
      </p>
    </JournalSection>
  )
}
