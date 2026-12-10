import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// The deploy workflow passes these from GitHub Pages; a custom domain makes BASE_PATH empty.
const site = process.env.SITE_URL || 'https://example.com';
const base = process.env.BASE_PATH || '/';
const prefix = base.replace(/\/$/, '');

// Images uploaded in the editor are saved as /uploads/...; prefix them when the site lives under a sub-path.
function prefixUploads() {
  return (tree) => {
    const walk = (node) => {
      if (node.tagName === 'img' && node.properties?.src?.startsWith('/uploads/')) {
        node.properties.src = prefix + node.properties.src;
      }
      node.children?.forEach(walk);
    };
    walk(tree);
  };
}

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  integrations: [sitemap()],
  markdown: { rehypePlugins: [prefixUploads] },
});
