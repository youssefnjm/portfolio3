import portrait from '../assets/illustrations/portrait.jpg'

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

export const ABOUT_TAGS = ['React', 'Next.js', 'Node.js', 'TypeScript', 'PostgreSQL', 'Docker', 'C / C++']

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
