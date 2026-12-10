import { getPosts, postUrl, formatDate, visibleCategories } from '../lib/site';
import { categoryBySlug } from '../lib/categories';

export async function GET() {
  const visible = new Set(visibleCategories.map((c) => c.slug));
  const posts = (await getPosts()).filter((p) => visible.has(p.data.category));
  const items = posts.map((p) => ({
    title: p.data.title,
    description: p.data.description,
    section: categoryBySlug(p.data.category).label,
    tags: p.data.tags,
    url: postUrl(p),
    date: formatDate(p.data.date),
  }));
  return new Response(JSON.stringify(items), { headers: { 'Content-Type': 'application/json' } });
}
