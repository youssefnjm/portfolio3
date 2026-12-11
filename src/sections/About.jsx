import JournalSection from '../components/layout/JournalSection'
import SectionHeader from '../components/layout/SectionHeader'
import { WavyLink } from '../components/ui/Button'
import CountUp from '../components/ui/CountUp'
import { Card, NoteLabel, PaperClip, Scribble, Stamp } from '../components/ui/Paper'
import Photo from '../components/ui/Photo'
import Reveal from '../components/ui/Reveal'
import { ABOUT_FACTS, ABOUT_PHOTO, STATS, TIMELINE } from '../data/about'
import { SITE } from '../data/site'
import { useInView } from '../hooks/useInView'
import { NEW_TAB } from '../lib/links'
import { cn } from '../lib/cn'
import { tilt } from '../lib/tilt'

/** Paper-clipped profile card: photo, quick facts and an "available" stamp. */
function ProfileCard() {
  return (
    <Reveal delay={0.1} className="relative mx-auto w-full max-w-sm md:max-w-none">
      <div className="relative -rotate-[1.5deg] rounded-sketch border-3 border-ink bg-paper p-4 pt-6 shadow-sketch-lg sm:p-5 sm:pt-7">
        <PaperClip className="absolute -top-7 left-10 z-10 h-16 w-6 rotate-6 text-subtle" />
        <Photo
          src={ABOUT_PHOTO.src}
          alt={ABOUT_PHOTO.alt}
          loading="lazy"
          decoding="async"
          className="block aspect-[5/4] w-full rounded-md border-2 border-ink bg-muted/10 object-cover object-[center_35%]"
        />
        <dl className="mt-4 divide-y-2 divide-dashed divide-ink/25">
          {ABOUT_FACTS.map((fact) => (
            <div key={fact.label} className="flex items-baseline justify-between gap-4 py-2">
              <dt className="font-mono text-label uppercase text-muted">{fact.label}</dt>
              <dd className="text-right font-hand text-hand text-ink">{fact.value}</dd>
            </div>
          ))}
        </dl>
        <Stamp className="absolute -right-3 top-[48%] -rotate-12 sm:-right-5">AVAILABLE</Stamp>
      </div>
    </Reveal>
  )
}

/** Vertical journey: a dashed spine with one index card per stop, newest first. */
function Timeline() {
  const [listRef, listInView] = useInView()
  return (
    <div id="journey" className="mt-20 grid gap-8 md:mt-24 lg:grid-cols-[4fr_8fr] lg:gap-12">
      <div>
        <h3 className="font-display text-h3 text-balance text-ink">The journey so far</h3>
        <p className="mt-3 max-w-[18rem] text-body text-muted">From physical sciences to peer-learning at 1337.</p>
      </div>
      <ol ref={listRef} className="relative space-y-9 pl-10 sm:pl-12">
        <span
          aria-hidden="true"
          className={cn(
            'absolute bottom-8 left-[11px] top-8 origin-top border-l-2 border-dashed border-ink/25',
            listInView ? 'animate-grow-y' : 'scale-y-0',
          )}
        />
        {TIMELINE.map((entry, i) => (
          <Reveal as="li" key={entry.title} delay={i * 0.08} className="relative">
            <span
              aria-hidden="true"
              className="absolute -left-10 top-7 grid size-6 place-items-center rounded-full border-2 border-ink bg-paper sm:-left-12"
            >
              <span className={cn('size-2 rounded-full', i === 0 ? 'bg-stamp' : 'bg-ink')} />
            </span>
            <Card className={cn('px-5 pb-5 pt-8 sm:px-7', tilt(i))}>
              <NoteLabel className="-top-4 left-4">{entry.date}</NoteLabel>
              <h4 className="font-display text-h4 text-ink">{entry.title}</h4>
              <p className="mt-2 text-body text-muted">{entry.description}</p>
            </Card>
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

      <div className="grid items-center gap-16 md:grid-cols-[5fr_7fr] md:gap-12 lg:gap-16">
        <ProfileCard />
        <Reveal delay={0.2}>
          <p className="text-lead text-ink">
            I&apos;m a full-stack developer who likes{' '}
            <em className="not-italic bg-[linear-gradient(transparent_62%,color-mix(in_srgb,var(--note)_45%,transparent)_0)]">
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
          <dl className="mt-10 grid grid-cols-3 divide-x-2 divide-dashed divide-ink/25 border-y-2 border-dashed border-ink/25">
            {STATS.map((stat) => (
              <div key={stat.label} className="flex flex-col-reverse items-center px-2 py-5 text-center">
                <dt className="mt-2 font-mono text-label uppercase text-muted">{stat.label}</dt>
                <dd className="font-display text-5xl leading-none text-ink lg:text-6xl">
                  <CountUp value={stat.value} />
                </dd>
              </div>
            ))}
          </dl>
          <WavyLink href={SITE.cvUrl} {...NEW_TAB} className="mt-6">
            Download CV ↗
          </WavyLink>
        </Reveal>
      </div>

      <Timeline />
    </JournalSection>
  )
}
