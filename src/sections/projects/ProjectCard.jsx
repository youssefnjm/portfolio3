import { TextLink } from '../../components/ui/Button'
import { Card } from '../../components/ui/Paper'
import Reveal from '../../components/ui/Reveal'
import Tag from '../../components/ui/Tag'
import { NEW_TAB } from '../../lib/links'
import { tilt } from '../../lib/tilt'

/** A compact taped index card: preview, title, summary, stack and GitHub link. */
export default function ProjectCard({ project, index }) {
  return (
    <Reveal as="article" delay={(index % 3) * 0.06} className={tilt(index)}>
      <Card taped className="flex h-full flex-col p-3 pb-5">
        <img
          src={project.img}
          alt={`${project.name} preview`}
          width="1290"
          height="824"
          loading="lazy"
          decoding="async"
          className="block aspect-[16/10] w-full rounded-md border-2 border-ink bg-muted/10 object-cover"
        />

        <div className="flex flex-1 flex-col px-2 pt-4">
          <p className="font-mono text-micro uppercase text-muted">{project.type}</p>
          <h3 className="mt-1.5 text-balance font-display text-h4 text-ink">
            <a href={project.github} {...NEW_TAB} className="hover:opacity-70">
              {project.name}
            </a>
          </h3>
          <p className="mt-2.5 line-clamp-3 text-small text-muted">{project.desc}</p>
          <ul aria-label="Tech stack" className="mb-5 mt-4 flex flex-wrap gap-1.5">
            {project.tech.map((tech) => (
              <li key={tech}>
                <Tag>{tech}</Tag>
              </li>
            ))}
          </ul>

          <div className="mt-auto flex justify-end border-t-2 border-dashed border-ink/25 pt-4">
            <TextLink href={project.github} {...NEW_TAB} aria-label={`${project.name} on GitHub`}>
              GitHub ↗
            </TextLink>
          </div>
        </div>
      </Card>
    </Reveal>
  )
}
