import { TextLink } from '../ui/Button'
import Container from './Container'

export default function Footer() {
  return (
    <footer>
      <Container>
        <div className="flex flex-wrap items-center justify-between gap-4 border-t-2 border-dashed border-ink/25 py-6 font-mono text-label uppercase text-muted">
          <span>© 2026 · Designed &amp; handcrafted with code</span>
          <TextLink href="#top">Back to page one ↑</TextLink>
        </div>
      </Container>
    </footer>
  )
}
