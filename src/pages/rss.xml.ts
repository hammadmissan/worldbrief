import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getPosts, postUrl, settings, url, visibleCategories } from '../lib/site';
import { categoryBySlug } from '../lib/categories';

export async function GET(context: APIContext) {
  const visible = new Set(visibleCategories.map((c) => c.slug));
  const posts = (await getPosts()).filter((p) => visible.has(p.data.category)).slice(0, 50);
  return rss({
    title: settings.siteName,
    description: settings.description,
    site: new URL(url('/'), context.site).href,
    items: posts.map((p) => ({
      title: p.data.title,
      description: p.data.description,
      pubDate: p.data.date,
      link: postUrl(p),
      categories: [categoryBySlug(p.data.category).label, ...p.data.tags],
    })),
  });
}
