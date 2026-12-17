import type { PageCollections } from '@nuxt/content';
import type MiniSearchType from 'minisearch';
import type { ComputedRef, Ref } from 'vue';
import { checksums } from '#content/manifest';

export interface SearchSection {
  id: string;
  title: string;
  titles: string[];
  level: number;
  content: string;
}

/** A run of text, flagged when it matches the query. Rendered as text nodes, never as HTML. */
export interface HighlightPart {
  text: string;
  match: boolean;
}

export interface SearchHit {
  /** Section id: page path plus `#anchor` for headings. */
  id: string;
  /** Headings between the page title and this section. */
  trail: string[];
  title: HighlightPart[];
  snippet: HighlightPart[];
  isPage: boolean;
}

export interface SearchHitGroup {
  /** Page path. */
  id: string;
  title: string;
  hits: SearchHit[];
}

export interface UseSearchIndexOptions {
  /** Fallback `path -> title` map (used in FTS mode to avoid fetching all sections twice). */
  pageTitles?: ComputedRef<Map<string, string>>;
}

interface ReadyMiniSearch {
  engine: MiniSearchType<SearchSection>;
  sectionsById: Map<string, SearchSection>;
  pageTitles: Map<string, string>;
}

const RESULT_LIMIT = 40;
const SNIPPET_LENGTH = 120;
const EMPTY_PAGE_TITLES = new Map<string, string>();
const CJK_CHAR_RE = /[\u3040-\u30FF\u3400-\u4DBF\u4E00-\u9FFF\uAC00-\uD7AF\uF900-\uFAFF]/;
const TOKEN_SEGMENT_RE = /[\u3040-\u30FF\u3400-\u4DBF\u4E00-\u9FFF\uAC00-\uD7AF\uF900-\uFAFF]+|[^\s\p{P}\p{S}\u3040-\u30FF\u3400-\u4DBF\u4E00-\u9FFF\uAC00-\uD7AF\uF900-\uFAFF]+/gu;

const indexCache = new Map<string, Promise<ReadyMiniSearch>>();
const readyIndexCache = new Map<string, ReadyMiniSearch>();

function normalizeWhitespace(text: string): string {
  if (!text) {
    return '';
  }
  if (!/^\s|\s$|\s{2,}|[\r\n\t]/.test(text)) {
    return text;
  }
  return text.replace(/\s+/g, ' ').trim();
}

/**
 * Splits Latin words (including camelCase parts at index time) and emits
 * unigrams + bigrams for CJK runs so Chinese, Japanese and Korean queries
 * match accurately without a heavy morphological segmenter.
 */
function tokenize(text: string, isQuery = false): string[] {
  const tokens: string[] = [];
  for (const match of text.matchAll(TOKEN_SEGMENT_RE)) {
    const segment = match[0];
    if (CJK_CHAR_RE.test(segment)) {
      if (segment.length === 1) {
        tokens.push(segment);
      } else {
        if (!isQuery) {
          for (let i = 0; i < segment.length; i++) {
            tokens.push(segment[i]!);
          }
        }
        for (let i = 0; i < segment.length - 1; i++) {
          tokens.push(segment.slice(i, i + 2));
        }
      }
    } else {
      tokens.push(segment);
      if (!isQuery) {
        const parts = segment.replace(/([a-z0-9])([A-Z])/g, '$1 $2').split(' ');
        if (parts.length > 1) {
          for (const part of parts) {
            if (part.length >= 2) {
              tokens.push(part);
            }
          }
        }
      }
    }
  }
  return tokens;
}

const REGEXP_SPECIAL_RE = /[.*+?^${}()|[\]\\]/g;

function splitTerms(query: string): string[] {
  return query.toLowerCase().split(/\s+/).filter(Boolean);
}

function buildTermsRegex(terms: string[]): RegExp | undefined {
  const unique = [...new Set(terms.filter(Boolean).map(term => term.toLowerCase()))]
    .sort((a, b) => b.length - a.length);
  if (!unique.length) {
    return undefined;
  }
  return new RegExp(`(${unique.map(term => term.replace(REGEXP_SPECIAL_RE, '\\$&')).join('|')})`, 'gi');
}

function splitHighlighted(text: string, pattern: RegExp | undefined): HighlightPart[] | undefined {
  if (!pattern) {
    return undefined;
  }
  const chunks = text.split(pattern);
  if (chunks.length === 1) {
    return undefined;
  }
  const parts: HighlightPart[] = [];
  for (let i = 0; i < chunks.length; i++) {
    const chunk = chunks[i];
    if (!chunk) {
      continue;
    }
    const match = i % 2 === 1;
    const prev = parts.at(-1);
    if (match && prev?.match) {
      prev.text += chunk;
    } else {
      parts.push({ text: chunk, match });
    }
  }
  return parts;
}

function highlightTextWithRegex(
  text: string,
  pattern: RegExp | undefined,
  matchedTerms?: string[],
): HighlightPart[] {
  if (!text) {
    return [];
  }
  return splitHighlighted(text, pattern)
    ?? (matchedTerms?.length ? splitHighlighted(text, buildTermsRegex(matchedTerms)) : undefined)
    ?? [{ text, match: false }];
}

/**
 * Splits `text` into highlighted parts. Exact query terms win; MiniSearch's
 * matched index terms are the fallback for typo-tolerant hits.
 */
export function highlightText(text: string, query: string, matchedTerms?: string[]): HighlightPart[] {
  return highlightTextWithRegex(text, buildTermsRegex(splitTerms(query)), matchedTerms);
}

function highlightSnippetWithRegex(
  content: string,
  pattern: RegExp | undefined,
  matchedTerms?: string[],
): HighlightPart[] {
  const text = normalizeWhitespace(content);
  if (!text) {
    return [];
  }
  if (text.length <= SNIPPET_LENGTH) {
    return highlightTextWithRegex(text, pattern, matchedTerms);
  }

  // Locate the earliest match first so highlighting only runs on the visible
  // 120-character window instead of scanning and allocating parts for the whole section.
  let activePattern = pattern;
  let firstOffset = pattern ? text.search(pattern) : -1;
  if (firstOffset === -1 && matchedTerms?.length) {
    activePattern = buildTermsRegex(matchedTerms);
    firstOffset = activePattern ? text.search(activePattern) : -1;
  }

  const start = firstOffset > 0 ? Math.max(0, firstOffset - 30) : 0;
  const end = Math.min(text.length, start + SNIPPET_LENGTH);
  const windowText = text.slice(start, end);

  const sliced = highlightTextWithRegex(windowText, activePattern);
  if (start > 0) {
    sliced.unshift({ text: '…', match: false });
  }
  if (end < text.length) {
    sliced.push({ text: '…', match: false });
  }
  return sliced;
}

/**
 * Cuts a window of `content` around its first highlighted part.
 */
export function highlightSnippet(content: string, query: string, matchedTerms?: string[]): HighlightPart[] {
  return highlightSnippetWithRegex(content, buildTermsRegex(splitTerms(query)), matchedTerms);
}

/**
 * Parses an FTS5 snippet with `<mark>` delimiters into parts. Everything is
 * kept as plain text, so markup inside the content can never be injected.
 */
export function parseMarkedSnippet(snippet: string): HighlightPart[] {
  return snippet
    .split(/(<mark>[\s\S]*?<\/mark>)/g)
    .filter(Boolean)
    .map(chunk => chunk.startsWith('<mark>')
      ? { text: chunk.slice(6, -7), match: true }
      : { text: chunk, match: false });
}

function pagePath(id: string): string {
  return id.split('#')[0] || '/';
}

/**
 * Groups ranked hits by page, keeping the order of each page's best hit.
 */
export function groupHits(
  items: Array<{ section: SearchSection; title: HighlightPart[]; snippet: HighlightPart[] }>,
  pageTitles: Map<string, string>,
): SearchHitGroup[] {
  const groups = new Map<string, SearchHitGroup>();
  for (const { section, title, snippet } of items) {
    const path = pagePath(section.id);
    let group = groups.get(path);
    if (!group) {
      group = {
        id: path,
        title: pageTitles.get(path) || section.titles[0] || section.title,
        hits: [],
      };
      groups.set(path, group);
    }
    group.hits.push({
      id: section.id,
      trail: section.titles.slice(1),
      title,
      snippet,
      isPage: !section.id.includes('#'),
    });
  }
  return [...groups.values()];
}

function buildMiniSearch(MiniSearch: typeof MiniSearchType, rawSections: SearchSection[]): ReadyMiniSearch {
  const sectionsById = new Map<string, SearchSection>();
  const pageTitles = new Map<string, string>();
  const uniqueSections: SearchSection[] = [];

  for (const raw of rawSections) {
    if (sectionsById.has(raw.id)) {
      continue;
    }
    const content = normalizeWhitespace(raw.content);
    const section: SearchSection = content === raw.content ? raw : { ...raw, content };
    sectionsById.set(section.id, section);
    uniqueSections.push(section);
    if (!section.id.includes('#')) {
      pageTitles.set(section.id, section.title);
    }
  }

  const engine = new MiniSearch<SearchSection>({
    idField: 'id',
    fields: ['title', 'titles', 'content'],
    storeFields: [],
    extractField: (doc, field) => field === 'titles'
      ? doc.titles.join(' ')
      : String(doc[field as keyof SearchSection] ?? ''),
    tokenize: text => tokenize(text, false),
    processTerm: term => term.toLowerCase(),
    searchOptions: {
      tokenize: text => tokenize(text, true),
      boost: { title: 4, titles: 1.5, content: 1 },
      prefix: term => !CJK_CHAR_RE.test(term),
      fuzzy: term => (!CJK_CHAR_RE.test(term) && term.length > 3) ? 0.2 : false,
      combineWith: 'AND',
      boostDocument: (id) => {
        const level = sectionsById.get(String(id))?.level || 1;
        return 1 + 0.25 / level;
      },
    },
  });
  engine.addAll(uniqueSections);

  return { engine, sectionsById, pageTitles };
}

function queryMiniSearch(ready: ReadyMiniSearch, term: string): SearchHitGroup[] {
  const hits = ready.engine.search(term);
  if (!hits.length) {
    return [];
  }

  const pattern = buildTermsRegex(splitTerms(term));
  const limited = hits.slice(0, RESULT_LIMIT);
  const items: Array<{ section: SearchSection; title: HighlightPart[]; snippet: HighlightPart[] }> = [];
  for (const hit of limited) {
    const section = ready.sectionsById.get(String(hit.id));
    if (!section) {
      continue;
    }
    items.push({
      section,
      title: highlightTextWithRegex(section.title, pattern, hit.terms),
      snippet: highlightSnippetWithRegex(section.content, pattern, hit.terms),
    });
  }
  return groupHits(items, ready.pageTitles);
}

async function fetchCollectionSections(target: keyof PageCollections): Promise<SearchSection[]> {
  const isPreview = import.meta.client && !!window.sessionStorage.getItem('previewToken');
  if (!isPreview) {
    const collectionName = String(target);
    const version = (checksums as Record<string, string | undefined>)[collectionName];
    try {
      const data = await $fetch<unknown>(
        `/api/_shadcn-docs/search/${encodeURIComponent(collectionName)}/sections.json`,
        {
          query: {
            ...(version ? { v: version } : {}),
            ...(import.meta.dev ? { t: Date.now() } : {}),
          },
        },
      );
      if (Array.isArray(data) && (data.length === 0 || typeof (data[0] as Partial<SearchSection>)?.id === 'string')) {
        return data as SearchSection[];
      }
    } catch {
      // Fall back to Nuxt Content's client SQLite database if a consumer
      // customized collections, disabled the search endpoint, or the host
      // answered a missing file with an HTML SPA fallback.
    }
  }
  return await queryCollectionSearchSections(target, { ignoredTags: ['style'] }) as SearchSection[];
}

function loadMiniSearchIndex(target: keyof PageCollections): Promise<ReadyMiniSearch> {
  const key = String(target);
  let pending = indexCache.get(key);
  if (!pending) {
    pending = Promise.all([
      import('minisearch'),
      fetchCollectionSections(target),
    ])
      .then(([{ default: MiniSearch }, data]) => {
        const ready = buildMiniSearch(MiniSearch, data);
        readyIndexCache.set(key, ready);
        return ready;
      })
      .catch((error) => {
        indexCache.delete(key);
        readyIndexCache.delete(key);
        throw error;
      });
    indexCache.set(key, pending);
  }
  return pending;
}

/**
 * Drops cached dev indices so edited markdown files are re-fetched on the next
 * search open. No-op in production where prerendered content is immutable.
 */
export function invalidateDevSearchCache() {
  if (import.meta.dev) {
    indexCache.clear();
    readyIndexCache.clear();
  }
}

/**
 * Loads the search index for the active docs collection on demand and runs
 * queries against it: a pre-extracted static JSON payload indexed by MiniSearch
 * (handles Latin, camelCase, typos, and CJK) by default, or SQLite FTS5
 * through `useSearchCollection` when `search.fts` is enabled.
 */
export function useSearchIndex(
  collection: Ref<keyof PageCollections>,
  options?: UseSearchIndexOptions,
) {
  const appConfig = useAppConfig();
  const useFts = !!appConfig.search?.fts;

  const status = ref<'idle' | 'loading' | 'ready' | 'error'>('idle');
  const fts = useFts
    ? useSearchCollection(collection, { immediate: false, ignoredTags: ['style'] })
    : undefined;

  async function load() {
    const target = collection.value;
    const key = String(target);

    if (!useFts && readyIndexCache.has(key)) {
      status.value = 'ready';
      return;
    }

    status.value = 'loading';
    try {
      if (useFts) {
        await fts!.init();
      } else {
        await loadMiniSearchIndex(target);
      }
      if (target === collection.value) {
        status.value = 'ready';
      }
    } catch (error) {
      if (target === collection.value) {
        status.value = 'error';
      }
      console.error('[shadcn-docs] Failed to load the search index', error);
    }
  }

  /**
   * Synchronous search path once the MiniSearch index is loaded in memory.
   * Returns `null` when an async pass (initial load or FTS5) is needed.
   */
  function searchSync(query: string): SearchHitGroup[] | null {
    if (useFts) {
      return null;
    }
    const term = query.trim();
    if (!term) {
      return [];
    }
    const ready = readyIndexCache.get(String(collection.value));
    if (!ready) {
      return null;
    }
    return queryMiniSearch(ready, term);
  }

  async function search(query: string): Promise<SearchHitGroup[]> {
    const term = query.trim();
    if (!term) {
      return [];
    }
    const target = collection.value;
    await load();
    if (target !== collection.value || status.value === 'error') {
      return [];
    }

    if (fts) {
      const results = await fts.search(term, {
        limit: RESULT_LIMIT,
        snippet: { columns: ['content'], around: 12, tag: 'mark' },
      });
      const pattern = buildTermsRegex(splitTerms(term));
      const titles = options?.pageTitles?.value ?? EMPTY_PAGE_TITLES;
      return groupHits(results.map(result => ({
        section: result,
        title: highlightTextWithRegex(result.title, pattern),
        snippet: result.snippets?.content
          ? parseMarkedSnippet(result.snippets.content)
          : highlightSnippetWithRegex(result.content, pattern),
      })), titles);
    }

    const ready = readyIndexCache.get(String(target));
    return ready ? queryMiniSearch(ready, term) : [];
  }

  return {
    status,
    useFts,
    load,
    searchSync,
    search,
  };
}
