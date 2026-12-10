export const CATEGORIES = [
  { slug: 'world', label: 'World', title: 'World / Current Affairs', description: 'The stories shaping countries, alliances and the people who live under them.' },
  { slug: 'war-conflict', label: 'War & Conflict', title: 'War & Conflict', description: 'Wars, ceasefires and the forces behind them, explained without the noise.' },
  { slug: 'analysis', label: 'Analysis', title: 'Analysis', description: 'What the news means, why it happened and what could come next.' },
  { slug: 'reports', label: 'Reports', title: 'Reports', description: 'In-depth reporting built on documents, data and primary sources.' },
  { slug: 'sports', label: 'Sports', title: 'Sports', description: 'The games, the tournaments and the politics that surround them.' },
  { slug: 'events', label: 'Events', title: 'Events', description: 'Summits, elections, tournaments and dates worth putting in the calendar.' },
  { slug: 'history', label: 'History', title: 'History', description: 'The past that explains the present.' },
  { slug: 'explainers', label: 'Explainers', title: 'Explainers / Overview', description: 'Big topics broken down into plain, clear answers.' },
] as const;

export type CategorySlug = (typeof CATEGORIES)[number]['slug'];
export const CATEGORY_SLUGS = CATEGORIES.map((c) => c.slug) as [CategorySlug, ...CategorySlug[]];
export const categoryBySlug = (slug: string) => CATEGORIES.find((c) => c.slug === slug)!;
