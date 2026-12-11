import JournalSection from '../components/layout/JournalSection'
import SectionHeader from '../components/layout/SectionHeader'
import Button, { WavyLink } from '../components/ui/Button'
import { Polaroid, Scribble, StickyNote, Tape } from '../components/ui/Paper'
import Reveal from '../components/ui/Reveal'
import Tag from '../components/ui/Tag'
import { ABOUT_PHOTO, ABOUT_TAGS, STATS, TIMELINE } from '../data/about'
import { SITE } from '../data/site'

const STAT_TILT = ['-rotate-[1.2deg]', 'rotate-[1.5deg]', 'rotate-0']

function Timeline() {
  return (
    <div id="journey" className="mt-20 border-t-2 border-dashed border-line pt-3 md:mt-24">
      <h3 className="sr-only">Journey</h3>
      <ol>
        {TIMELINE.map((entry, i) => (
          <Reveal as="li" key={entry.title} delay={i * 0.08} className="grid gap-2 py-6 sm:grid-cols-[8rem_1fr] sm:gap-6">
            <time className="pt-1 font-mono text-label uppercase tracking-[0.12em] text-muted">{entry.date}</time>
            <div>
              <h4 className="font-display text-h4 text-ink">{entry.title}</h4>
              <p className="mt-2 max-w-[42rem] text-body text-muted">{entry.description}</p>
            </div>
          </Reveal>
        ))}
      </ol>
    </div>
  )
}

export default function About() {
  return (
    <JournalSection id="about" page={2} doodles={{ left: '{', right: ';' }}>
      <SectionHeader
        eyebrow="Chapter 01 · About me"
        title={
          <>
            A dev with a <span className="whitespace-nowrap"><Scribble>sketchbook</Scribble>.</span>
          </>
        }
      />

      <div className="grid items-start gap-16 md:grid-cols-[5fr_7fr] md:gap-12 lg:gap-16">
        <Reveal delay={0.1} className="relative mx-auto w-full max-w-[17rem] -rotate-3 sm:max-w-xs md:max-w-none">
          <Tape className="-top-4 left-1/2 h-8 w-28 -translate-x-1/2 rotate-4" />
          <Polaroid caption="that's me, mostly →">
            <img
              src={ABOUT_PHOTO.src}
              alt={ABOUT_PHOTO.alt}
              loading="lazy"
              decoding="async"
              className="block aspect-square w-full rounded-lg bg-muted/10 object-cover"
            />
          </Polaroid>
          <StickyNote className="-right-3 -top-10 w-28 rotate-6 text-lg sm:-bottom-8 sm:-right-6.5 sm:top-auto sm:w-36 sm:text-hand">
            coffee + code = happy
          </StickyNote>
        </Reveal>

        <Reveal delay={0.2}>
          <p className="text-lead text-ink">
            I&apos;m a full-stack developer who likes{' '}
            <em className="bg-[linear-gradient(transparent_62%,color-mix(in_srgb,var(--note)_45%,transparent)_0)]">
              clean architecture
            </em>{' '}
            and messy sketchbooks in equal measure.
          </p>

          <div className="mt-6 max-w-[36rem] space-y-4 text-body text-muted">
            <p>
              I build things for the web from database to pixel. Most days that means turning rough ideas into fast,
              readable and scalable products, then polishing them until they feel hand-made.
            </p>
            <p>
              I learn by shipping, break things on purpose and write notes about it afterwards. Currently a student at
              1337, open to freelance and to teams that care about craft.
            </p>
          </div>

          <dl className="mt-9 grid grid-cols-3 gap-3 sm:gap-4">
            {STATS.map((stat, i) => (
              <div
                key={stat.label}
                className={`flex flex-col-reverse items-center rounded-sketch-sm border-2 border-ink px-2 py-4 text-center sm:px-3.5 ${STAT_TILT[i]}`}
              >
                <dt className="mt-1 font-mono text-label uppercase tracking-[0.14em] text-muted">{stat.label}</dt>
                <dd className="font-display text-4xl leading-none text-ink sm:text-5xl lg:text-6xl">{stat.value}</dd>
              </div>
            ))}
          </dl>

          <ul className="mt-9 flex flex-wrap gap-2.5">
            {ABOUT_TAGS.map((tag) => (
              <li key={tag}>
                <Tag interactive>{tag}</Tag>
              </li>
            ))}
          </ul>

          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Button href="#contact" variant="outline">
              Let&apos;s collaborate →
            </Button>
            <WavyLink href={SITE.cvUrl} target="_blank" rel="noopener noreferrer">
              Download CV
            </WavyLink>
          </div>
        </Reveal>
      </div>

      <Timeline />
    </JournalSection>
  )
}
