import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { LuCornerUpRight, LuSend } from 'react-icons/lu'
import { NAV_GROUPS, isExternal } from '../../data/site'
import { cn } from '../../lib/cn'
import Button from '../ui/Button'
import ThemeToggle from '../ui/ThemeToggle'

const BAR_HEIGHT = 60

/** Floating notebook-tab navigation that unfolds into three index cards. */
export default function Navbar({ theme, onToggleTheme }) {
  const [open, setOpen] = useState(false)
  const navRef = useRef(null)
  const cardsRef = useRef([])
  const firstRender = useRef(true)

  useLayoutEffect(() => {
    gsap.set(cardsRef.current, { y: 40, opacity: 0 })
  }, [])

  // Unfold: grow the bar to fit the cards, then stagger them in. Fold: the reverse.
  useLayoutEffect(() => {
    if (firstRender.current) {
      firstRender.current = false
      return
    }
    const nav = navRef.current
    const cards = cardsRef.current
    const ease = 'power3.out'
    if (open) {
      gsap.to(nav, { height: 'auto', duration: 0.4, ease, overwrite: true })
      gsap.to(cards, { y: 0, opacity: 1, duration: 0.4, ease, stagger: 0.08, delay: 0.3, overwrite: true })
    } else {
      gsap.to(cards, { y: 40, opacity: 0, duration: 0.2, ease, overwrite: true })
      gsap.to(nav, { height: BAR_HEIGHT, duration: 0.4, ease, delay: 0.1, overwrite: true })
    }
  }, [open])

  // Keep the open panel fitted when the layout reflows; close on Escape.
  useEffect(() => {
    if (!open) return
    const onResize = () => gsap.set(navRef.current, { height: 'auto' })
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('resize', onResize)
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('resize', onResize)
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  const close = () => setOpen(false)

  return (
    <header className="fixed inset-x-0 top-3 z-50 px-3 sm:top-4 sm:px-4">
      <nav
        ref={navRef}
        aria-label="Main"
        className="relative mx-auto h-15 max-w-200 overflow-hidden rounded-sketch border-2 border-ink bg-paper text-ink shadow-sketch-sm"
      >
        <div className="relative flex h-15 items-center justify-between gap-2 px-2">
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="nav-panel"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="flex min-h-11 cursor-pointer items-center gap-3 rounded-sketch-sm px-2.5 transition-opacity hover:opacity-70"
          >
            <span aria-hidden="true" className="flex w-6 flex-col gap-1.5">
              <span className={cn('h-0.5 w-6 bg-current transition-transform duration-300', open && 'translate-y-1 rotate-45')} />
              <span className={cn('h-0.5 w-6 bg-current transition-transform duration-300', open && '-translate-y-1 -rotate-45')} />
            </span>
            <span aria-hidden="true" className="hidden font-mono text-small font-bold uppercase tracking-[0.1em] sm:inline">
              {open ? 'Close' : 'Menu'}
            </span>
          </button>

          <a
            href="#top"
            onClick={close}
            aria-label="Youssef Noujoum — back to top"
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 px-2 py-1 font-display text-[1.375rem] leading-none tracking-[-0.02em] transition-opacity hover:opacity-70"
          >
            YN<span className="text-note-ink">.</span>
          </a>

          <div className="flex items-center gap-2">
            <ThemeToggle theme={theme} onToggle={onToggleTheme} />
            <div className="hidden sm:block">
              <Button href="#contact" onClick={close}>
                Say hi <LuSend aria-hidden="true" className="size-4" />
              </Button>
            </div>
          </div>
        </div>

        <div id="nav-panel" inert={!open} className="flex flex-col gap-2 px-2 pb-2 md:flex-row">
          {NAV_GROUPS.map((group, i) => (
            <div
              key={group.label}
              ref={(el) => (cardsRef.current[i] = el)}
              className="flex flex-1 flex-col gap-2 rounded-sketch-sm border-2 border-ink bg-paper px-4 py-3 md:min-h-44"
            >
              <p className="font-hand text-lg md:text-[1.375rem]">{group.label}</p>
              <ul className="mt-auto flex flex-col">
                {group.links.map((link) => {
                  const external = isExternal(link.href)
                  return (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        onClick={close}
                        {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
                        className="inline-flex min-h-9 items-center gap-1.5 font-hand text-base text-muted transition-colors hover:text-ink"
                      >
                        <LuCornerUpRight aria-hidden="true" className="shrink-0" />
                        {link.label}
                      </a>
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}
        </div>
      </nav>
    </header>
  )
}
