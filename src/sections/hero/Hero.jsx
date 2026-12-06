import character from '../../assets/illustrations/character.png'
import { MarginDoodles } from '../../components/layout/JournalSection'
import Container from '../../components/layout/Container'
import { Eyebrow } from '../../components/layout/SectionHeader'
import Button, { WavyLink } from '../../components/ui/Button'
import { Polaroid, Scribble, StickyNote, Tape } from '../../components/ui/Paper'
import Reveal from '../../components/ui/Reveal'
import Tag from '../../components/ui/Tag'
import { SITE } from '../../data/site'
import Ticker from './Ticker'
import Typewriter from './Typewriter'

const TAGLINES = ['Built for performance.', 'Coded with passion.', 'Shipped with care.']

function HeroArt() {
  return (
    <Reveal delay={0.2} className="relative mx-auto w-full max-w-[15.5rem] sm:max-w-xs lg:max-w-[25rem]">
      <div className="animate-float-tilt">
        <Tape className="-top-4 left-1/2 h-7.5 w-28 -translate-x-1/2 -rotate-4" />
        <Polaroid inverse caption="hello, world!">
          <img
            src={character}
            alt="Youssef's hand-drawn character, a friendly developer mascot"
            width="1024"
            height="1024"
            className="block w-full rounded-lg bg-paper"
          />
        </Polaroid>
        <StickyNote className="-left-6 bottom-8 w-28 -rotate-7 text-lg sm:-left-9 sm:w-36 sm:text-hand">
          psst… my eyes follow you 👀
        </StickyNote>
      </div>
      <span aria-hidden="true" className="absolute -left-8 top-[30%] hidden font-mono text-4xl text-muted/40 lg:block">{'{'}</span>
      <span aria-hidden="true" className="absolute -right-6 bottom-[22%] hidden font-mono text-3xl text-muted/30 lg:block">;</span>
    </Reveal>
  )
}

export default function Hero() {
  return (
    <section id="top" className="relative flex min-h-svh flex-col pt-24 sm:pt-28">
      <MarginDoodles left="{" right=";" />
      <Container className="relative flex flex-1 flex-col">
        <div className="grid flex-1 items-center gap-14 pb-14 pt-6 lg:grid-cols-[7fr_5fr] lg:gap-12 lg:py-10">
          <Reveal>
            <Eyebrow>Portfolio · Vol. 3 · 2026</Eyebrow>
            <h1 className="mt-6 font-display text-display text-ink lg:text-display-lg">
              <span className="block">Designed</span>
              <span className="block">
                for <Scribble>scale.</Scribble>
              </span>
            </h1>
            <Typewriter words={TAGLINES} className="mt-8" />
            <p className="mt-6 max-w-copy text-body text-muted">
              Full-stack developer crafting digital experiences at the intersection of clean architecture and creative
              problem solving.
            </p>
            <div className="mt-7 flex flex-wrap gap-2.5">
              <Tag dot>Available for work</Tag>
              <Tag>Open to freelance</Tag>
              <Tag>1337 Student</Tag>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Button href="#contact">Let&apos;s collaborate →</Button>
              <WavyLink href={SITE.cvUrl} target="_blank" rel="noopener noreferrer">
                Download CV
              </WavyLink>
            </div>
          </Reveal>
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
