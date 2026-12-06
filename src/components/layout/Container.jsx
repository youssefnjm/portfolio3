import { cn } from '../../lib/cn'

/** The one page-width container: 70rem max, shared horizontal gutters. */
export default function Container({ className, children }) {
  return <div className={cn('mx-auto w-full max-w-page px-5 sm:px-8', className)}>{children}</div>
}
