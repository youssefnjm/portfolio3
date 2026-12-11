import { useInView } from '../../hooks/useInView'
import { cn } from '../../lib/cn'

const TAPE_SIZES = {
  sm: 'h-6 w-20',
  lg: 'h-7 w-24',
}

/** Translucent masking tape: `sm` on index cards, `lg` on big sheets. Position and rotation come from className. */
export function Tape({ size = 'sm', className }) {
  return (
    <span
      aria-hidden="true"
      className={cn('absolute z-10 border-x-2 border-dashed border-night/20 bg-tape', TAPE_SIZES[size], className)}
    />
  )
}

/**
 * Index card: the one small-card surface used across the page (ID card, timeline, projects, certificates).
 * `taped` sticks a strip of tape on the top edge. Padding, layout and tilt come from className.
 */
export function Card({ as = 'div', taped = false, className, children, ...rest }) {
  const Tag = as
  return (
    <Tag className={cn('relative rounded-sketch-sm border-2 border-ink bg-paper shadow-sketch', className)} {...rest}>
      {taped && <Tape className="-top-3 left-1/2 -translate-x-1/2 rotate-2" />}
      {children}
    </Tag>
  )
}

/** Yellow handwritten label stuck on a card's top edge ("no. 01", "2024 — Now"). Position comes from className. */
export function NoteLabel({ className, children }) {
  return (
    <span
      className={cn(
        'absolute z-10 -rotate-3 whitespace-nowrap bg-note px-3 py-0.5 font-hand text-hand text-night shadow-sketch-sm',
        className,
      )}
    >
      {children}
    </span>
  )
}

/** Yellow sticky note with handwriting. Position, rotation, width and text size come from className. */
export function StickyNote({ className, children }) {
  return (
    <p
      className={cn(
        'absolute z-10 rounded-note bg-note px-3.5 pb-4 pt-3 text-center font-hand leading-[1.1] text-night shadow-sketch-sm',
        className,
      )}
    >
      {children}
    </p>
  )
}

/**
 * Polaroid-style frame: thick sketch border, offset shadow and a handwritten caption.
 * `inverse` renders the dark notebook-page variant.
 */
export function Polaroid({ caption, inverse = false, className, children }) {
  return (
    <figure
      className={cn(
        'relative rounded-sketch border-3 bg-paper p-3.5 pb-14 shadow-sketch-lg',
        inverse ? 'inverse border-paper' : 'border-ink',
        className,
      )}
    >
      {children}
      <figcaption className="absolute inset-x-0 bottom-3.5 text-center font-hand text-hand text-ink sm:bottom-3 sm:text-hand-lg">
        {caption}
      </figcaption>
    </figure>
  )
}

/** Bent-wire paper clip. Position, rotation, size and color come from className. */
export function PaperClip({ className }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 64" fill="none" className={className}>
      <path d="M8 20V8a6 6 0 0 1 12 0v40a9 9 0 0 1-18 0V16" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  )
}

/**
 * Red rubber-stamp label ("AVAILABLE", "VERIFIED"), thumped down the first time it scrolls into view.
 * Position and rotation come from className.
 */
export function Stamp({ className, children }) {
  const [ref, inView] = useInView()
  return (
    <span
      ref={ref}
      className={cn(
        'inline-block rounded-md border-[2.5px] border-stamp bg-page px-2.5 py-1 font-mono text-label font-bold text-stamp',
        inView ? 'animate-stamp' : 'opacity-0',
        className,
      )}
    >
      {children}
    </span>
  )
}

/** Accent word in a heading: the same note-yellow scribble underline everywhere, drawn in when it appears. */
export function Scribble({ children }) {
  const [ref, inView] = useInView()
  return (
    <span ref={ref} className="relative inline-block">
      {children}
      <svg
        aria-hidden="true"
        viewBox="0 0 300 18"
        preserveAspectRatio="none"
        className="pointer-events-none absolute bottom-[-0.16em] left-[-2%] h-[0.2em] min-h-2 w-[104%] text-note"
      >
        {/* pathLength 1 lets the dash offset run from 1 (hidden) to 0 (fully drawn) whatever the path's size */}
        <path
          d="M3 12 C40 3,70 17,110 8 S190 4,220 11 S280 14,297 5"
          fill="none"
          stroke="currentColor"
          strokeWidth="5"
          strokeLinecap="round"
          pathLength="1"
          strokeDasharray="1"
          strokeDashoffset="1"
          className={inView ? 'animate-draw' : undefined}
        />
      </svg>
    </span>
  )
}
