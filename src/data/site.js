import cvUrl from '../assets/docs/youssef-noujoum-cv.pdf'

export const SITE = {
  name: 'Youssef Noujoum',
  email: 'youssefnoujoum04@gmail.com',
  github: 'https://github.com/youssefnjm',
  githubHandle: '@youssefnjm',
  linkedin: 'https://www.linkedin.com/in/youssef-noujoum-079bb0289/',
  linkedinHandle: 'youssef-noujoum',
  cvUrl,
}

/** Number of journal "pages" (sections) — used by the page markers. */
export const PAGE_COUNT = 6

export const NAV_GROUPS = [
  {
    label: 'About',
    links: [
      { label: 'About me', href: '#about' },
      { label: 'Journey', href: '#journey' },
      { label: 'Certifications', href: '#certificates' },
    ],
  },
  {
    label: 'Work',
    links: [
      { label: 'Projects', href: '#projects' },
      { label: 'Skills', href: '#stack' },
    ],
  },
  {
    label: 'Contact',
    links: [
      { label: 'Get in touch', href: '#contact' },
      { label: 'Email', href: `mailto:${SITE.email}` },
      { label: 'LinkedIn', href: SITE.linkedin },
      { label: 'GitHub', href: SITE.github },
    ],
  },
]

export const CONTACT_LINKS = [
  { label: 'Email', value: SITE.email, href: `mailto:${SITE.email}` },
  { label: 'GitHub', value: SITE.githubHandle, href: SITE.github },
  { label: 'LinkedIn', value: SITE.linkedinHandle, href: SITE.linkedin },
]

export const isExternal = (href) => /^https?:\/\//.test(href)

/** EmailJS (contact form). These are EmailJS's public, client-side IDs. */
export const EMAILJS = {
  serviceId: 'service_jvcdp3g',
  templateId: 'template_io9yexj',
  publicKey: 'OjftJ0MJrM7vC20CT',
}
