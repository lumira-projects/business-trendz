import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { readdirSync, readFileSync } from 'node:fs';
import { rehypeHeadingIds } from '@astrojs/markdown-remark';
import rehypeToc from './src/lib/rehype-toc.mjs';
import rehypeFaqSchema from './src/lib/rehype-faq-schema.mjs';

// Date de dernière modification de chaque article (updatedDate, sinon pubDate),
// pour renseigner <lastmod> dans le sitemap.
const SITE = 'https://business-trendz.com';
const articlesDir = new URL('./src/content/articles/', import.meta.url);
const lastmodByUrl = new Map();
for (const file of readdirSync(articlesDir).filter((f) => f.endsWith('.md'))) {
  const frontmatter = readFileSync(new URL(file, articlesDir), 'utf8').split('---')[1] ?? '';
  const date = (frontmatter.match(/^updatedDate:\s*"?([^"\n]+)"?/m) ??
    frontmatter.match(/^pubDate:\s*"?([^"\n]+)"?/m))?.[1];
  const parsed = date ? new Date(date) : null;
  if (parsed && !Number.isNaN(parsed.getTime())) {
    lastmodByUrl.set(`${SITE}/${file.replace(/\.md$/, '')}/`, parsed.toISOString());
  }
}
const latestLastmod = [...lastmodByUrl.values()].sort().at(-1);

export default defineConfig({
  site: 'https://business-trendz.com',
  trailingSlash: 'always',
  build: {
    format: 'directory',
  },
  markdown: {
    rehypePlugins: [rehypeHeadingIds, rehypeToc, rehypeFaqSchema],
    shikiConfig: {
      theme: 'github-light',
      wrap: true,
    },
  },
  integrations: [
    sitemap({
      filter: (page) =>
        !page.includes('/admin/') &&
        !page.includes('/api/') &&
        !page.includes('/mentions-legales/') &&
        !page.includes('/politique-') &&
        !page.includes('/nous-contacter/'),
      changefreq: 'weekly',
      priority: 0.7,
      i18n: { defaultLocale: 'fr', locales: { fr: 'fr-FR' } },
      serialize(item) {
        const lastmod = lastmodByUrl.get(item.url);
        if (lastmod) item = { ...item, lastmod };
        if (item.url === 'https://business-trendz.com/') {
          return { ...item, priority: 1.0, changefreq: 'daily', lastmod: latestLastmod };
        }
        if (item.url.includes('/c/')) {
          return { ...item, priority: 0.8, changefreq: 'daily' };
        }
        return item;
      },
    }),
  ],
});
