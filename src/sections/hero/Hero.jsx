import character from '../../assets/illustrations/character.png'
import Container from '../../components/layout/Container'
import { MarginDoodles } from '../../components/layout/JournalSection'
import { Eyebrow } from '../../components/layout/SectionHeader'
import Button, { WavyLink } from '../../components/ui/Button'
import { Card, PaperClip, Polaroid, Scribble, Stamp, Tape } from '../../components/ui/Paper'
import Photo from '../../components/ui/Photo'
import Reveal from '../../components/ui/Reveal'
import { SITE } from '../../data/site'
import { NEW_TAB } from '../../lib/links'
import Ticker from './Ticker'

const ID_FIELDS = [
  { label: 'Name', value: SITE.name },
  { label: 'Role', value: 'Full-stack developer' },
]

/** Small paper-clipped ID card, same family as the About profile card. */
function IdCard({ className }) {
  return (
    <div className={className}>
      <Card className="px-4 pb-4 pt-5">
        <PaperClip className="absolute -top-6 right-6 h-14 w-5 -rotate-6 text-subtle" />
        <dl className="space-y-2 text-left">
          {ID_FIELDS.map((field) => (
            <div key={field.label}>
              <dt className="font-mono text-micro uppercase text-muted">{field.label}</dt>
              <dd className="font-hand text-xl leading-tight text-ink">{field.value}</dd>
            </div>
          ))}
        </dl>
        <Stamp className="absolute -bottom-4 right-3 -rotate-6">AVAILABLE</Stamp>
      </Card>
    </div>
  )
}

/** Desk collage: the character polaroid with the ID card laid over the photo (never over the caption). */
function HeroArt() {
  return (
    <Reveal delay={0.2} className="relative mx-auto w-full max-w-sm sm:max-w-md lg:max-w-none">
      <div className="ml-auto w-[84%] animate-float-tilt sm:w-[70%]">
        <div className="relative rotate-3">
          <Tape size="lg" className="-top-4 left-1/2 -translate-x-1/2 -rotate-4" />
          <Polaroid inverse caption="hello, world!">
            <Photo
              src={character}
              alt="Youssef's hand-drawn character, a friendly developer mascot"
              width="1024"
              height="1024"
              className="block w-full rounded-lg bg-paper"
            />
          </Polaroid>
        </div>
      </div>
      {/* Stacked under the polaroid on phones, laid over its lower-left corner from sm up */}
      <IdCard className="relative mt-8 w-[72%] -rotate-3 sm:absolute sm:bottom-[16%] sm:left-0 sm:mt-0 sm:w-[46%]" />
    </Reveal>
  )
}

export default function Hero() {
  return (
    <section id="top" className="relative flex min-h-svh flex-col pt-24 sm:pt-28">
      <MarginDoodles left="{" right=";" />
      <Container className="relative flex flex-1 flex-col">
        <div className="grid flex-1 items-center gap-16 pb-16 pt-6 lg:grid-cols-[6fr_5fr] lg:gap-12 lg:py-10">
          {/* Intro plays in order: eyebrow, the two title lines, copy, actions */}
          <div>
            <Reveal>
              <Eyebrow>Hi, I&apos;m {SITE.name}</Eyebrow>
            </Reveal>
            <h1 className="mt-6 font-display text-display text-ink lg:text-display-lg">
              <Reveal as="span" delay={0.1} className="block">
                Designed
              </Reveal>
              <Reveal as="span" delay={0.2} className="block">
                for <Scribble>scale.</Scribble>
              </Reveal>
            </h1>
            <Reveal as="p" delay={0.35} className="mt-6 max-w-copy text-body text-muted">
              Full-stack developer crafting digital experiences at the intersection of clean architecture and creative
              problem solving.
            </Reveal>
            <Reveal delay={0.45} className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Button href="#contact">Let&apos;s collaborate →</Button>
              <WavyLink href={SITE.cvUrl} {...NEW_TAB}>
                Download CV ↗
              </WavyLink>
            </Reveal>
          </div>
          <HeroArt />
        </div>
      </Container>

      {/* Full-bleed: spans the viewport edge to edge, outside the page container */}
      <Ticker />

      <Container className="flex justify-center">
        <a
          href="#about"
          className="mx-auto flex flex-col items-center pb-10 pt-7 font-mono text-label uppercase tracking-[0.25em] text-muted transition-colors hover:text-ink"
        >
          Scroll
          <span aria-hidden="true" className="animate-bob text-[1.375rem] tracking-normal">↓</span>
        </a>
      </Container>
    </section>
  )
}
