import { useEffect, useState } from 'react'
import { cn } from '../../lib/cn'

const TYPE_MS = 70
const DELETE_MS = 35
const HOLD_MS = 1600

/** Types each phrase, pauses, erases it, then moves to the next one. */
export default function Typewriter({ words, className }) {
  const [index, setIndex] = useState(0)
  const [length, setLength] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const word = words[index]
    let delay = deleting ? DELETE_MS : TYPE_MS
    let step = () => setLength((n) => n + (deleting ? -1 : 1))

    if (!deleting && length === word.length) {
      delay = HOLD_MS
      step = () => setDeleting(true)
    } else if (deleting && length === 0) {
      step = () => {
        setDeleting(false)
        setIndex((i) => (i + 1) % words.length)
      }
    }

    const timer = setTimeout(step, delay)
    return () => clearTimeout(timer)
  }, [words, index, length, deleting])

  return (
    <p className={cn('flex h-[1.3em] items-center gap-3 font-serif text-[clamp(1.125rem,2.2vw,1.625rem)] italic leading-tight text-muted', className)}>
      <span aria-hidden="true" className="not-italic text-note-ink">→</span>
      <span aria-hidden="true" className="animate-blink whitespace-nowrap border-r-[3px] border-note pr-1.5">
        {words[index].slice(0, length)}
      </span>
      <span className="sr-only">{words.join(' ')}</span>
    </p>
  )
}
