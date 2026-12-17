import type { ServerLocaleConfig } from '../../../../utils/content';
import { queryCollectionSearchSections } from '@nuxt/content/server';
import { checksums } from '#content/manifest';
import { getAvailableLocales, getCollectionsToQuery } from '../../../../utils/content';

interface ServerSearchSection {
  id: string;
  title: string;
  titles: string[];
  level: number;
  content: string;
}

type QuerySearchSections = (
  event: Parameters<typeof queryCollectionSearchSections>[0],
  collection: string,
  opts?: { ignoredTags?: string[] },
) => Promise<ServerSearchSection[]>;

const sectionCache = !import.meta.dev
  ? new Map<string, Promise<ServerSearchSection[]>>()
  : undefined;

/**
 * Serves pre-extracted, whitespace-normalized search sections for a docs
 * collection so default client search skips downloading SQLite WASM and
 * parsing the full AST dump in the browser. Prerendered into static gzipped
 * JSON during build and memoized in production SSR memory.
 */
export default defineEventHandler(async (event) => {
  const collection = getRouterParam(event, 'collection');
  const config = useRuntimeConfig(event);
  const serverConfig = config.public as unknown as ServerLocaleConfig;
  const availableLocales = getAvailableLocales(serverConfig);
  const allowedCollections = getCollectionsToQuery(undefined, availableLocales, 'docs');

  if (!collection || !allowedCollections.includes(collection)) {
    throw createError({
      statusCode: 404,
      statusMessage: 'Search collection not found',
    });
  }

  if (import.meta.dev) {
    setHeader(event, 'cache-control', 'no-store');
  } else {
    const version = getQuery(event).v;
    const expected = (checksums as Record<string, string | undefined>)[collection];
    setHeader(
      event,
      'cache-control',
      typeof version === 'string' && expected && version === expected
        ? 'public, max-age=31536000, immutable'
        : 'public, max-age=3600, stale-while-revalidate=86400',
    );
  }

  const load = () => (queryCollectionSearchSections as unknown as QuerySearchSections)(
    event,
    collection,
    { ignoredTags: ['style'] },
  ).then(sections => sections.map(section => ({
    id: section.id,
    title: section.title,
    titles: section.titles,
    level: section.level,
    content: section.content.replace(/\s+/g, ' ').trim(),
  })));

  if (!sectionCache) {
    return await load();
  }

  let pending = sectionCache.get(collection);
  if (!pending) {
    pending = load().catch((error) => {
      sectionCache.delete(collection);
      throw error;
    });
    sectionCache.set(collection, pending);
  }
  return await pending;
});
