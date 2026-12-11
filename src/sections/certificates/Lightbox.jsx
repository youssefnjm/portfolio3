import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'

const controlClass =
  'grid size-11.5 cursor-pointer place-items-center rounded-[14px_5px_14px_5px] border-2 border-cream font-mono text-xl font-bold text-cream transition-colors hover:bg-cream hover:text-night'

/** Full-screen certificate viewer. Keyboard: ←/→ to browse, Esc to close. */
export default function Lightbox({ items, index, onClose, onNavigate }) {
  const closeRef = useRef(null)
  const item = items[index]
  const step = (delta) => onNavigate((index + delta + items.length) % items.length)

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') onNavigate((i) => (i - 1 + items.length) % items.length)
      if (e.key === 'ArrowRight') onNavigate((i) => (i + 1) % items.length)
    }
    const previousFocus = document.activeElement
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
      previousFocus?.focus?.()
    }
  }, [items.length, onClose, onNavigate])

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Certificate viewer"
      onClick={(e) => e.target === e.currentTarget && onClose()}
      className="fixed inset-0 z-100 flex animate-fade-in flex-col items-center justify-center gap-4 bg-night/90 px-16 py-20 sm:px-20"
    >
      <button ref={closeRef} type="button" onClick={onClose} aria-label="Close" className={`${controlClass} absolute right-4 top-4 sm:right-5 sm:top-5`}>
        ✕
      </button>
      <button type="button" onClick={() => step(-1)} aria-label="Previous certificate" className={`${controlClass} absolute left-2 top-1/2 -translate-y-1/2 sm:left-4`}>
        ←
      </button>
      <button type="button" onClick={() => step(1)} aria-label="Next certificate" className={`${controlClass} absolute right-2 top-1/2 -translate-y-1/2 sm:right-4`}>
        →
      </button>

      <div key={index} className="flex max-h-[72vh] max-w-240 -rotate-[0.6deg] animate-pop rounded-[14px] border-3 border-cream bg-cream p-2 sm:p-3">
        <img src={item.img} alt={`${item.title} certificate`} className="block max-h-[calc(72vh-1.5rem)] max-w-full object-contain" />
      </div>
      <p className="text-center font-mono text-small tracking-widest text-cream">
        {item.title} — {item.issuer}, {item.year} ({index + 1}/{items.length})
      </p>
    </div>,
    document.body,
  )
}
