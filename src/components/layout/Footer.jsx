import Container from './Container'

export default function Footer() {
  return (
    <footer>
      <Container>
        <div className="flex flex-wrap items-center justify-between gap-4 border-t-2 border-dashed border-muted py-6 font-mono text-label uppercase tracking-[0.14em] text-muted">
          <span>© 2026 · Designed &amp; handcrafted with code</span>
          <a href="#top" className="border-b-[1.5px] border-ink text-ink transition-opacity hover:opacity-70">
            Back to page one ↑
          </a>
        </div>
      </Container>
    </footer>
  )
}
