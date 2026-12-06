import { cn } from '../../lib/cn'

/** Translucent masking tape. Position, rotation and size (height/width) come from className. */
export function Tape({ className }) {
  return (
    <span
      aria-hidden="true"
      className={cn('absolute z-10 border-x-2 border-dashed border-night/20 bg-tape', className)}
    />
  )
}

/** Yellow sticky note with handwriting. Position, rotation, width and text size come from className. */
export function StickyNote({ className, children }) {
  return (
    <p
      className={cn(
        'absolute z-10 rounded-note bg-note px-3.5 pb-4 pt-3 text-center font-hand font-semibold leading-[1.1] text-night shadow-sketch-sm',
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
      <figcaption className="absolute inset-x-0 bottom-3.5 text-center font-hand text-hand font-semibold text-ink sm:bottom-3 sm:text-hand-lg">
        {caption}
      </figcaption>
    </figure>
  )
}

/** Accent word in a heading: same note-yellow scribble underline everywhere. */
export function Scribble({ children }) {
  return (
    <span className="relative inline-block">
      {children}
      <svg
        aria-hidden="true"
        viewBox="0 0 300 18"
        preserveAspectRatio="none"
        className="pointer-events-none absolute -bottom-[0.16em] left-[-2%] h-[0.2em] min-h-2 w-[104%] text-note"
      >
        <path
          d="M3 12 C40 3,70 17,110 8 S190 4,220 11 S280 14,297 5"
          fill="none"
          stroke="currentColor"
          strokeWidth="5"
          strokeLinecap="round"
        />
      </svg>
    </span>
  )
}
