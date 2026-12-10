import { getCollection, type CollectionEntry } from 'astro:content';
import settings from '../data/settings.json';
import { CATEGORIES } from './categories';

export { settings };
export type Post = CollectionEntry<'posts'>;

const base = import.meta.env.BASE_URL.replace(/\/$/, '');
/** Site-relative link that also works when the site is served from /repo-name/. */
export const url = (path: string) => (/^https?:/.test(path) ? path : base + path);

export const postUrl = (p: Post) => url(`/story/${p.id}/`);
export const tagSlug = (t: string) => t.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/** Sections hidden in settings disappear from the menu, homepage and their own pages. */
export const visibleCategories = CATEGORIES.filter((c) => !settings.hiddenSections.includes(c.slug));

/** Published posts, newest first. Future-dated posts stay hidden until a rebuild after their date. */
export async function getPosts() {
  const now = Date.now();
  const all = await getCollection('posts', (p) => !p.data.draft && p.data.date.valueOf() <= now);
  return all.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export const formatDate = (d: Date) =>
  d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
