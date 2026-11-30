export const SECTIONS = [
  { id: 'about', label: 'About' },
  { id: 'work', label: 'Campaigns' },
  { id: 'fanpages', label: 'Fanpages' },
  { id: 'activations', label: 'Activations' },
  { id: 'tours', label: 'Tours' },
  { id: 'publications', label: 'Publications' },
  { id: 'socials', label: 'Socials' },
  { id: 'decks', label: 'Decks' },
  { id: 'contact', label: 'Contact' },
] as const

export type SectionId = (typeof SECTIONS)[number]['id']

export const NAV_ITEMS: { id: SectionId; label: string; covers: SectionId[] }[] = [
  { id: 'about', label: 'About', covers: ['about'] },
  {
    id: 'work',
    label: 'Portfolio',
    covers: SECTIONS.filter((s) => s.id !== 'about' && s.id !== 'contact').map((s) => s.id),
  },
  { id: 'contact', label: 'Contact', covers: ['contact'] },
]
