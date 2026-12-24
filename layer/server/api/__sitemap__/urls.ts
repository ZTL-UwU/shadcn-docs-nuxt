import { queryCollection } from '@nuxt/content/server';
import { localeUsesPrefix, normalizeLocale } from '../../../utils/locale';
import {
  getCollectionsToQuery,
  getLocaleFromPath,
  getServerLocaleContext,
  isNavigationPath,
} from '../../utils/content';

interface SitemapContentPage {
  path?: string;
  sitemap?: boolean | number | null;
  modifiedAt?: string;
  date?: string | Date;
  meta?: Record<string, unknown>;
}

interface SitemapAlternative {
  hreflang: string;
  href: string;
}

interface SitemapEntry {
  loc: string;
  lastmod?: string;
  alternatives?: SitemapAlternative[];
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

function isExcludedFromSitemap(page: SitemapContentPage): boolean {
  // `@nuxtjs/sitemap` turns `sitemap: false` and `robots: noindex` into `null`
  // during `content:file:afterParse`, while SQLite may read booleans as `0`/`1`.
  if (page.sitemap === false || page.sitemap === null || page.sitemap === 0) {
    return true;
  }
  return page.meta?.sitemap === false;
}

function getCanonicalRouteKey(
  path: string,
  locale: string | undefined,
  defaultLocale: string | undefined,
  strategy: string,
): string {
  const normalized = path.length > 1 ? path.replace(/\/+$/, '') : path;
  if (!locale || !localeUsesPrefix(locale, defaultLocale, strategy)) {
    return normalized;
  }
  const prefix = `/${locale}`;
  if (normalized === prefix) {
    return '/';
  }
  return normalized.startsWith(`${prefix}/`) ? normalized.slice(prefix.length) : normalized;
}

/**
 * Content-backed URL source for `@nuxtjs/sitemap`.
 * Queries docs, landing, and optional blog collections across all active locales,
 * honours `sitemap: false` frontmatter, skips `.navigation` entries, and attaches
 * `hreflang` alternates only for translations that actually exist.
 */
export default defineSitemapEventHandler(async (event) => {
  const { availableLocales, defaultLocale, strategy, hasLanding, blogCollections } = getServerLocaleContext(event);
  const publicConfig = useRuntimeConfig(event).public as {
    shadcnDocs?: { filteredLocales?: Array<{ code: string; language?: string }> };
  };
  const languageByCode = new Map(
    (publicConfig.shadcnDocs?.filteredLocales || []).map(locale => [
      normalizeLocale(locale.code),
      locale.language || locale.code,
    ]),
  );

  const collections = [
    ...getCollectionsToQuery(availableLocales, 'docs'),
    ...(hasLanding ? getCollectionsToQuery(availableLocales, 'landing') : []),
    ...(blogCollections !== undefined ? blogCollections : getCollectionsToQuery(availableLocales, 'blog')),
  ];

  const urls: SitemapEntry[] = [];
  const seen = new Set<string>();

  interface SitemapQuery {
    select: (...fields: string[]) => { all: () => Promise<SitemapContentPage[]> };
  }

  const results = await Promise.all(
    collections.map(async (collection) => {
      // Optional collections (such as `landing` or `blog`) may not exist; skip silently.
      const fields = collection.startsWith('blog')
        ? ['path', 'sitemap', 'modifiedAt', 'meta', 'date']
        : ['path', 'sitemap', 'modifiedAt', 'meta'];
      const pages = await (queryCollection as unknown as (e: unknown, name: string) => SitemapQuery)(event, collection)
        .select(...fields)
        .all()
        .catch(() => [] as SitemapContentPage[]);
      return { collection, pages };
    }),
  );

  for (const { collection, pages } of results) {
    for (const page of pages) {
      const meta = page.meta || {};
      const path = page.path || '/';

      if (
        isExcludedFromSitemap(page)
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

  if (availableLocales.length > 1) {
    const translations = new Map<string, Map<string, string>>();
    for (const entry of urls) {
      const locale = getLocaleFromPath(entry.loc, availableLocales, defaultLocale, strategy);
      if (!locale) {
        continue;
      }
      const key = getCanonicalRouteKey(entry.loc, locale, defaultLocale, strategy);
      let group = translations.get(key);
      if (!group) {
        group = new Map<string, string>();
        translations.set(key, group);
      }
      group.set(locale, entry.loc);
    }

    for (const entry of urls) {
      const locale = getLocaleFromPath(entry.loc, availableLocales, defaultLocale, strategy);
      if (!locale) {
        continue;
      }
      const key = getCanonicalRouteKey(entry.loc, locale, defaultLocale, strategy);
      const group = translations.get(key);
      if (!group || group.size <= 1) {
        continue;
      }

      const alternatives: SitemapAlternative[] = [];
      for (const code of availableLocales) {
        const href = group.get(code);
        if (href) {
          alternatives.push({
            hreflang: languageByCode.get(code) || code,
            href,
          });
        }
      }
      const defaultHref = defaultLocale ? group.get(defaultLocale) : undefined;
      if (defaultHref) {
        alternatives.push({ hreflang: 'x-default', href: defaultHref });
      }
      entry.alternatives = alternatives;
    }
  }

  return urls;
});
