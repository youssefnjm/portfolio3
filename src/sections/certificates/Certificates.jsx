import { useCallback, useState } from 'react'
import JournalSection from '../../components/layout/JournalSection'
import SectionHeader, { Counter } from '../../components/layout/SectionHeader'
import { Scribble, Tape } from '../../components/ui/Paper'
import Reveal from '../../components/ui/Reveal'
import { CERTIFICATES } from '../../data/certificates'
import Lightbox from './Lightbox'

function CertificateCard({ cert, index, onOpen }) {
  return (
    <Reveal
      delay={(index % 4) * 0.08}
      className="transition-transform duration-300 odd:-rotate-2 even:rotate-[1.4deg] hover:rotate-0 hover:-translate-y-2 hover:scale-[1.02] lg:even:mt-6.5"
    >
      <button
        type="button"
        onClick={() => onOpen(index)}
        aria-label={`Open ${cert.title}`}
        className="relative block w-full cursor-zoom-in rounded-sketch border-2 border-ink bg-page p-2 text-left shadow-sketch-sm"
      >
        <Tape className="-top-4 left-1/2 h-6.5 w-21 -translate-x-1/2 -rotate-3" />
        <span className="relative flex aspect-[1.414/1] rounded-sketch border-3 border-ink bg-paper p-2.5 shadow-sketch">
          <img
            src={cert.img}
            alt=""
            loading="lazy"
            decoding="async"
            className="block size-full rounded-[5px] object-cover"
          />
          <span className="absolute -bottom-3 -right-3 z-10 -rotate-10 rounded-md border-[2.5px] border-stamp bg-page px-2.5 py-1 font-mono text-label font-bold tracking-[0.16em] text-stamp">
            VERIFIED
          </span>
        </span>
        <span className="block px-1 pb-1 pt-5">
          <span className="block font-mono text-label uppercase tracking-[0.16em] text-muted">
            {cert.issuer} · {cert.year}
          </span>
          <span className="mt-1.5 block font-display text-h4 text-ink">{cert.title}</span>
        </span>
      </button>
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
