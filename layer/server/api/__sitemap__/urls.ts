import type { ServerLocaleConfig } from '../../utils/content';
import { queryCollection } from '@nuxt/content/server';
import { getAvailableLocales, getCollectionsToQuery, isNavigationPath } from '../../utils/content';

interface SitemapContentPage {
  path?: string;
  sitemap?: boolean;
  modifiedAt?: string;
  date?: string | Date;
  meta?: Record<string, unknown>;
}

function formatLastmod(value: unknown): string | undefined {
  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    return value.toISOString().split('T')[0];
  }
  if (typeof value === 'string' && value.trim()) {
    return value.split('T')[0];
  }
  return undefined;
}

/**
 * Content-backed URL source for `@nuxtjs/sitemap`.
 * Queries docs, landing, and optional blog collections across all active locales,
 * honours `sitemap: false` frontmatter, and skips `.navigation` entries.
 */
export default defineSitemapEventHandler(async (event) => {
  const config = useRuntimeConfig(event);
  const serverConfig = config.public as unknown as ServerLocaleConfig;
  const availableLocales = getAvailableLocales(serverConfig);

  const hasLanding = serverConfig.shadcnDocs?.hasLanding !== false;
  const blogCollections = serverConfig.shadcnDocs?.blogCollections;

  const collections = [
    ...getCollectionsToQuery(undefined, availableLocales, 'docs'),
    ...(hasLanding ? getCollectionsToQuery(undefined, availableLocales, 'landing') : []),
    ...(blogCollections !== undefined ? blogCollections : getCollectionsToQuery(undefined, availableLocales, 'blog')),
  ];

  const urls: Array<{ loc: string; lastmod?: string }> = [];
  const seen = new Set<string>();

  for (const collection of collections) {
    // Optional collections (such as `landing` or `blog`) may not exist; skip silently.
    const pages = await (
      queryCollection as unknown as (e: unknown, name: string) => { all: () => Promise<SitemapContentPage[]> }
    )(event, collection)
      .all()
      .catch(() => [] as SitemapContentPage[]);

    for (const page of pages) {
      const meta = page.meta || {};
      const path = page.path || '/';

      if (
        page.sitemap === false
        || meta.sitemap === false
        || isNavigationPath(path)
        || seen.has(path)
      ) {
        continue;
      }

      seen.add(path);
      const lastmod = formatLastmod(page.modifiedAt ?? meta.modifiedAt ?? page.date);

      urls.push({
        loc: path,
        ...(lastmod ? { lastmod } : {}),
      });

      // The blog index is a route, not a content page: list it once per locale that has posts.
      const blogIndex = path.match(/^(.*?\/blog)(?:\/|$)/)?.[1];
      if (collection.startsWith('blog') && blogIndex && !seen.has(blogIndex)) {
        seen.add(blogIndex);
        urls.push({ loc: blogIndex });
      }
    }
  }

  return urls;
});
