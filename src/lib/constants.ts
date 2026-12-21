export const sections = [
  { slug: 'about-me', title: 'About me' },
  { slug: 'publications', title: 'Publications' },
  { slug: 'talks', title: 'Talks' },
  { slug: 'teaching', title: 'Teaching' },
  { slug: 'education', title: 'Education' },
] as const

export type SectionSlug = (typeof sections)[number]['slug']
