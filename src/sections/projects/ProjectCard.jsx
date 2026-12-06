import Reveal from '../../components/ui/Reveal'
import Tag from '../../components/ui/Tag'

const linkClass =
  'border-b-2 border-ink pb-0.5 font-mono text-small font-bold uppercase tracking-[0.1em] text-ink transition-opacity hover:opacity-60'

export default function ProjectCard({ project, index }) {
  const number = String(index + 1).padStart(2, '0')

  return (
    <Reveal
      as="article"
      delay={(index % 2) * 0.08}
      className="transition-transform duration-300 odd:-rotate-[0.8deg] even:rotate-[0.8deg] hover:rotate-0 hover:-translate-y-1.5 md:even:mt-7"
    >
      <div className="relative rounded-sketch border-3 border-ink bg-paper p-3 shadow-sketch">
        <span className="absolute -top-4.5 left-4.5 z-10 -rotate-4 bg-note px-3.5 py-0.5 font-hand text-hand font-semibold text-night shadow-sketch-sm">
          no. {number}
        </span>
        <span className="absolute -top-3.5 right-4 z-10 hidden rounded-[12px_4px_12px_4px] border-[1.5px] border-ink bg-page px-2.5 py-1 font-mono text-[0.65625rem] uppercase tracking-[0.14em] text-ink sm:block">
          {project.type}
        </span>
        <img
          src={project.img}
          alt={`${project.name} preview`}
          width="1290"
          height="824"
          loading="lazy"
          decoding="async"
          className="block aspect-[1290/824] w-full rounded-[10px_10px_8px_8px] bg-muted/10 object-cover"
        />
      </div>

      <p className="mt-6 font-mono text-label uppercase text-muted sm:hidden">{project.type}</p>
      <h3 className="mt-2 flex items-start gap-2.5 font-display text-h3 text-ink sm:mt-6">
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0_2px] bg-[position:0_100%] bg-no-repeat transition-[background-size] duration-300 hover:bg-[length:100%_2px]"
        >
          {project.name}
        </a>
        <span aria-hidden="true" className="text-[0.6em] leading-[1.6]">↗</span>
      </h3>

      <p className="mt-3 text-body text-muted">{project.desc}</p>

      <ul aria-label="Tech stack" className="mt-4 flex flex-wrap gap-2">
        {project.tech.map((tech) => (
          <li key={tech}>
            <Tag size="sm">{tech}</Tag>
          </li>
        ))}
      </ul>

      <div className="mt-5 flex flex-wrap gap-5">
        {project.live && (
          <a href={project.live} target="_blank" rel="noopener noreferrer" className={linkClass}>
            Live demo
          </a>
        )}
        <a href={project.github} target="_blank" rel="noopener noreferrer" className={linkClass}>
          View on GitHub
        </a>
      </div>
    </Reveal>
  )
}
