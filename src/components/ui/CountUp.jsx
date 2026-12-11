import { useEffect, useState } from 'react'
import { useInView } from '../../hooks/useInView'

const DURATION_MS = 1400

/**
 * Counts the leading number of a stat ("20+") up from zero the first time it scrolls into view.
 * Values without a leading number ("∞") are shown as they are. Screen readers only get the final value.
 */
export default function CountUp({ value }) {
  const [ref, inView] = useInView()
  const match = /^(\d+)(.*)$/.exec(value)
  const target = match ? Number(match[1]) : null
  const suffix = match ? match[2] : ''
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!inView || target === null) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setCount(target)
      return
    }
    let frame
    const start = performance.now()
    const tick = (now) => {
      const progress = Math.min(1, (now - start) / DURATION_MS)
      setCount(Math.round((1 - (1 - progress) ** 3) * target)) // ease-out cubic
      if (progress < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [inView, target])

  return (
    <span ref={ref} className="tabular-nums">
      <span aria-hidden="true">{target === null ? value : `${count}${suffix}`}</span>
      <span className="sr-only">{value}</span>
    </span>
  )
}
