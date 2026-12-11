import { useInView } from '../../hooks/useInView'
import { cn } from '../../lib/cn'

/** An <img> that develops like a polaroid (washed out, then full colour) the first time it scrolls into view. */
export default function Photo({ className, alt, ...rest }) {
  const [ref, inView] = useInView()
  return <img ref={ref} alt={alt} className={cn(inView ? 'animate-develop' : 'opacity-0', className)} {...rest} />
}
