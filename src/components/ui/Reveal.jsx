import { useInView } from '../../hooks/useInView'
import { cn } from '../../lib/cn'

/** Fades its content up the first time it scrolls into view. */
export default function Reveal({ as = 'div', delay = 0, className, style, children, ...rest }) {
  const Tag = as
  const [ref, inView] = useInView()

  return (
    <Tag
      ref={ref}
      className={cn(inView ? 'animate-fade-up' : 'opacity-0', className)}
      style={delay ? { animationDelay: `${delay}s`, ...style } : style}
      {...rest}
    >
      {children}
    </Tag>
  )
}
