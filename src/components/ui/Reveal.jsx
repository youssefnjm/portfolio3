import { useEffect, useRef, useState } from 'react'
import { cn } from '../../lib/cn'

/** Fades its content up the first time it scrolls into view. */
export default function Reveal({ as = 'div', delay = 0, className, style, children, ...rest }) {
  const Tag = as
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el || typeof IntersectionObserver === 'undefined') {
      setVisible(true)
      return
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { rootMargin: '0px 0px -8% 0px' },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <Tag
      ref={ref}
      className={cn(visible ? 'animate-fade-up' : 'opacity-0', className)}
      style={delay ? { animationDelay: `${delay}s`, ...style } : style}
      {...rest}
    >
      {children}
    </Tag>
  )
}
