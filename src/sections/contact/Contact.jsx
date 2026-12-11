import JournalSection from '../../components/layout/JournalSection'
import SectionHeader from '../../components/layout/SectionHeader'
import { Scribble, Stamp } from '../../components/ui/Paper'
import Reveal from '../../components/ui/Reveal'
import { CONTACT_LINKS } from '../../data/site'
import { linkTarget } from '../../lib/links'
import LetterForm from './LetterForm'

export default function Contact() {
  return (
    <JournalSection id="contact" page={6} doodles={{ left: '{', right: ';' }} className="pb-24 md:pb-32">
      <SectionHeader
        eyebrow="Last chapter · Contact"
        title={
          <>
            Let&apos;s make something <span className="whitespace-nowrap"><Scribble>together</Scribble>.</span>
          </>
        }
      />

      <div className="grid items-start gap-16 lg:grid-cols-[5fr_6fr] lg:gap-16 xl:gap-18">
        <Reveal delay={0.1}>
          <p className="max-w-[34rem] text-lead text-ink">
            Got a project, an internship, or just an idea scribbled on a napkin? Drop me a line. I read everything and
            reply fast.
          </p>
          <p className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-2">
            <Stamp className="-rotate-3">AVAILABLE</Stamp>
            <span className="font-hand text-hand text-muted">for work &amp; freelance</span>
          </p>

          <ul className="mt-9 divide-y-2 divide-dashed divide-ink/25 border-y-2 border-dashed border-ink/25">
            {CONTACT_LINKS.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  {...linkTarget(link.href)}
                  className="group flex items-center gap-4 py-4.5 pl-1 pr-1 text-ink transition-[padding] duration-200 hover:pl-4"
                >
                  <span className="flex min-w-0 flex-1 flex-col gap-1">
                    <span className="font-mono text-label uppercase text-muted">{link.label}</span>
                    <span className="font-display text-base tracking-[-0.01em] [overflow-wrap:anywhere] sm:text-xl">{link.value}</span>
                  </span>
                  <span aria-hidden="true" className="text-[1.375rem] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                    ↗
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.2}>
          <LetterForm />
        </Reveal>
      </div>
    </JournalSection>
  )
}
