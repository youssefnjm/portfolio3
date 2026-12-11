# Youssef Noujoum — developer journal

Personal portfolio built with React 19, Vite and Tailwind CSS v4. The design is a hand-drawn notebook: ruled paper, tape, sticky notes and sketchy borders.

```bash
npm install
npm run dev      # local dev server
npm run build    # production build → dist/
npm run lint
```

## Structure

```
src/
  index.css              design tokens (@theme), theme colors, fonts, base styles
  App.jsx                page shell: navbar, sections, footer
  hooks/useTheme.js      light/dark toggle (initial theme is set in index.html)
  data/                  all content: projects, skills, certificates, timeline, links
  lib/                   cn (class joiner), tilt (card tilt + hover), links (new-tab props), format (pad2)
  components/
    layout/              Container, JournalSection (page wrapper), SectionHeader (+ Eyebrow, Counter), Navbar, Footer
    ui/                  Button (+ TextLink, WavyLink), Chip (+ ChipGroup), Tag, Reveal, ThemeToggle, ToolIcon,
                         Paper (Card, Tape, NoteLabel, StickyNote, Polaroid, PaperClip, Stamp, Scribble)
  sections/              Hero, About, Projects, Skills, Certificates, Contact
  assets/                images, fonts, CV
```

## Design system

Styling is Tailwind-first; `src/index.css` only holds what utilities can't express (tokens, fonts, the paper grain and the `.inverse` scope).

- **Colors** (`bg-page`, `bg-paper`, `text-ink`, `text-muted`, `bg-note`, `text-stamp`, …) follow the active theme. Tailwind's default palette is turned off so only journal colors exist. Wrapping an element in `.inverse` flips it to the dark "notebook page" palette (hero polaroid, contact letter). Dashed dividers are `border-dashed border-ink/25`.
- **Type**: `font-display` (Fraunces) for headings, `font-mono` (Space Mono) for body and labels, `font-hand` (Patrick Hand, regular weight only) for annotations, `font-serif` for the letter. Sizes: `text-display`, `text-h2`, `text-h3`, `text-h4`, `text-lead`, `text-body`, `text-small`, `text-label`, `text-micro`, `text-hand`, `text-hand-lg`.
- **Layout**: one container (`max-w-page`, `px-5 sm:px-8`), every section uses `JournalSection` (`py-20 md:py-28`) and `SectionHeader`.
- **Shapes**: `rounded-sketch`, `rounded-sketch-sm`, `rounded-pill`, `rounded-note`, `shadow-sketch(-sm|-lg)`, `bg-ruled` (line spacing via `[--rule:34px]`).
- **Building blocks**: small surfaces are a `Card` (add `taped` for tape on top) tilted with `tilt(index)`; big sheets (polaroid, profile card, letter) use `rounded-sketch border-3 shadow-sketch-lg`. Toggles are `Chip`s inside a `ChipGroup`, stack names are `Tag`s, availability is a `Stamp`.

To add a project, add an entry to `src/data/projects.js`.
