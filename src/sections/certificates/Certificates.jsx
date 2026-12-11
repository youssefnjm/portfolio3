import { useCallback, useState } from 'react'
import JournalSection from '../../components/layout/JournalSection'
import SectionHeader, { Counter } from '../../components/layout/SectionHeader'
import { Card, Scribble, Stamp } from '../../components/ui/Paper'
import Reveal from '../../components/ui/Reveal'
import { CERTIFICATES } from '../../data/certificates'
import { tilt } from '../../lib/tilt'
import Lightbox from './Lightbox'

/** Taped index card holding one certificate; opens the full-size viewer. */
function CertificateCard({ cert, index, onOpen }) {
  return (
    <Reveal delay={(index % 4) * 0.06} className={tilt(index)}>
      <Card
        as="button"
        taped
        type="button"
        onClick={() => onOpen(index)}
        aria-label={`Open ${cert.title}`}
        className="block w-full cursor-zoom-in p-3 pb-5 text-left"
      >
        <span className="relative block">
          <img
            src={cert.img}
            alt=""
            loading="lazy"
            decoding="async"
            className="block aspect-[1.414/1] w-full rounded-md border-2 border-ink bg-muted/10 object-cover"
          />
          <Stamp className="absolute -bottom-3 -right-3 -rotate-10">VERIFIED</Stamp>
        </span>
        <span className="block px-2 pt-5">
          <span className="block font-mono text-micro uppercase text-muted">
            {cert.issuer} · {cert.year}
          </span>
          <span className="mt-1.5 block text-balance font-display text-h4 text-ink">{cert.title}</span>
        </span>
      </Card>
    </Reveal>
  )
}

export default function Certificates() {
  const [openIndex, setOpenIndex] = useState(null)
  const close = useCallback(() => setOpenIndex(null), [])

  return (
    <JournalSection id="certificates" page={5} doodles={{ left: '★' }}>
      <SectionHeader
        eyebrow="Chapter 04 · Proof of work"
        title={
          <>
            <Scribble>Certificates</Scribble>
            <Counter value={CERTIFICATES.length} />
          </>
        }
        aside="Pinned to the wall of my notebook. Tap any certificate to read it up close."
      />
      <div className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
        {CERTIFICATES.map((cert, index) => (
          <CertificateCard key={cert.title} cert={cert} index={index} onOpen={setOpenIndex} />
        ))}
      </div>
      {openIndex !== null && (
        <Lightbox items={CERTIFICATES} index={openIndex} onClose={close} onNavigate={setOpenIndex} />
      )}
    </JournalSection>
  )
}
