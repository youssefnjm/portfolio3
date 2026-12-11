import portrait from '../assets/illustrations/portrait.jpg'
import { SITE } from './site'

/**
 * Photo shown in the About polaroid. `src` accepts any image URL:
 * a local import (as here) or a remote link such as 'https://…/me.jpg'.
 */
export const ABOUT_PHOTO = {
  src: portrait,
  alt: 'Portrait of Youssef Noujoum',
}

export const STATS = [
  { value: '3+', label: 'Years coding' },
  { value: '20+', label: 'Projects' },
  { value: '∞', label: 'Coffees' },
]

/** Handwritten facts on the About profile card. */
export const ABOUT_FACTS = [
  { label: 'Name', value: SITE.name },
  { label: 'Role', value: 'Full-stack developer' },
  { label: 'Now', value: 'Student at 1337' },
  { label: 'Open to', value: 'Freelance & teams' },
  { label: 'Fuel', value: 'Coffee ☕' },
]

export const TIMELINE = [
  {
    date: '2024 — Now',
    title: 'Student at 1337 Coding School (42 Network)',
    description:
      'Advancing software engineering through project-based peer learning. Focused on low-level programming, systems logic, C/C++, algorithms, and building high-performance unmanaged code.',
  },
  {
    date: '2023 — 2024',
    title: 'Technicien Spécialisé - Full-Stack Development',
    description:
      'Learned full-stack development hands-on at Centre de Formation Professionnelle Hassania, building and deploying real-world digital solutions with modern web technologies.',
  },
  {
    date: '2022',
    title: 'Baccalauréat - Physical Sciences & Chemistry',
    description:
      'Graduated from high school with a focus on physical sciences and chemistry, laying the foundation for analytical thinking and problem-solving skills.',
  },
]
