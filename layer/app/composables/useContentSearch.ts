import type { PageCollections } from '@nuxt/content';
import type { FuseResult, FuseResultMatch } from 'fuse.js';
import type { Ref } from 'vue';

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

const RESULT_LIMIT = 40;
const SNIPPET_LENGTH = 120;

/**
 * Shared open state and query of the documentation search dialog (`AppSearch`).
 */
export function useContentSearch() {
  const open = useState<boolean>('shadcn-docs:search-open', () => false);
  const query = useState<string>('shadcn-docs:search-query', () => '');

  function setOpen(value: boolean) {
    open.value = value;
  }

  function toggle() {
    open.value = !open.value;
  }

  return {
    open,
    query,
    setOpen,
    toggle,
  };
}

function mergeRanges(ranges: Array<[number, number]>): Array<[number, number]> {
  const sorted = ranges.filter(([start, end]) => end >= start).sort((a, b) => a[0] - b[0]);
  const merged: Array<[number, number]> = [];
  for (const range of sorted) {
    const last = merged.at(-1);
    if (last && range[0] <= last[1] + 1) {
      last[1] = Math.max(last[1], range[1]);
    } else {
      merged.push([range[0], range[1]]);
    }
  }
  return merged;
}

function toParts(text: string, ranges: Array<[number, number]>): HighlightPart[] {
  const parts: HighlightPart[] = [];
  let cursor = 0;
  for (const [start, end] of mergeRanges(ranges)) {
    if (start > cursor) {
      parts.push({ text: text.slice(cursor, start), match: false });
    }
    parts.push({ text: text.slice(start, end + 1), match: true });
    cursor = end + 1;
  }
  if (cursor < text.length) {
    parts.push({ text: text.slice(cursor), match: false });
  }
  return parts;
}

/**
 * Inclusive ranges of every case-insensitive occurrence of the query terms.
 * Works for CJK text too, where a query is usually one unspaced term.
 */
function findTermRanges(text: string, query: string): Array<[number, number]> {
  const haystack = text.toLocaleLowerCase();
  const ranges: Array<[number, number]> = [];
  for (const term of query.toLocaleLowerCase().split(/\s+/).filter(Boolean)) {
    let index = haystack.indexOf(term);
    while (index !== -1) {
      ranges.push([index, index + term.length - 1]);
      index = haystack.indexOf(term, index + term.length);
    }
  }
  return ranges;
}

/**
 * Splits `text` into highlighted parts. Exact term matches win; Fuse's fuzzy
 * match indices are the fallback for typo-tolerant hits.
 */
export function highlightText(text: string, query: string, match?: FuseResultMatch): HighlightPart[] {
  let ranges = findTermRanges(text, query);
  if (!ranges.length && match?.indices) {
    const minLength = Math.min(2, query.trim().length);
    ranges = match.indices
      .filter(([start, end]) => end - start + 1 >= minLength)
      .map(([start, end]) => [start, end] as [number, number]);
  }
  return toParts(text, ranges);
}

/**
 * Cuts a window of `content` around its first highlighted part.
 */
export function highlightSnippet(content: string, query: string, match?: FuseResultMatch): HighlightPart[] {
  const text = content.replace(/\s+/g, ' ').trim();
  const parts = highlightText(text, query, match);
  const firstMatch = parts.findIndex(part => part.match);
  if (text.length <= SNIPPET_LENGTH) {
    return parts;
  }

  let offset = 0;
  if (firstMatch > 0) {
    offset = parts.slice(0, firstMatch).reduce((total, part) => total + part.text.length, 0);
  }
  const start = Math.max(0, offset - 30);
  const end = start + SNIPPET_LENGTH;

  const sliced: HighlightPart[] = [];
  let position = 0;
  for (const part of parts) {
    const partStart = position;
    const partEnd = position + part.text.length;
    position = partEnd;
    if (partEnd <= start || partStart >= end) {
      continue;
    }
    sliced.push({
      text: part.text.slice(Math.max(0, start - partStart), Math.min(part.text.length, end - partStart)),
      match: part.match,
    });
  }
  if (start > 0) {
    sliced.unshift({ text: '…', match: false });
  }
  if (end < text.length) {
    sliced.push({ text: '…', match: false });
  }
  return sliced;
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

/**
 * Loads the search sections of the active docs collection on demand and runs
 * queries against them: Fuse.js by default (handles CJK), or SQLite FTS5
 * through `useSearchCollection` when `search.fts` is enabled.
 */
export function useSearchIndex(collection: Ref<keyof PageCollections>) {
  const appConfig = useAppConfig();
  const useFts = !!appConfig.search?.fts;

  const status = ref<'idle' | 'loading' | 'ready' | 'error'>('idle');
  const sections = shallowRef<SearchSection[]>([]);
  const pageTitles = computed(() => new Map(
    sections.value.filter(section => !section.id.includes('#')).map(section => [section.id, section.title]),
  ));

  let fuse: import('fuse.js').default<SearchSection> | undefined;
  let loadedFor: string | undefined;
  const fts = useFts
    ? useSearchCollection(collection, { immediate: false, ignoredTags: ['style'] })
    : undefined;

  async function load() {
    if (loadedFor === collection.value && status.value !== 'error') {
      return;
    }
    const target = collection.value;
    loadedFor = target;
    status.value = 'loading';
    try {
      const [{ default: Fuse }, data] = await Promise.all([
        import('fuse.js'),
        queryCollectionSearchSections(target, { ignoredTags: ['style'] }),
      ]);
      if (target !== collection.value) {
        return;
      }
      sections.value = data as SearchSection[];
      if (!useFts) {
        fuse = new Fuse(sections.value, {
          keys: [
            { name: 'title', weight: 4 },
            { name: 'titles', weight: 1.5 },
            { name: 'content', weight: 1 },
          ],
          includeMatches: true,
          ignoreLocation: true,
          threshold: 0.3,
          minMatchCharLength: 1,
        });
      } else {
        await fts!.init();
      }
      status.value = 'ready';
    } catch (error) {
      loadedFor = undefined;
      status.value = 'error';
      console.error('[shadcn-docs] Failed to load the search index', error);
    }
  }

  async function search(query: string): Promise<SearchHitGroup[]> {
    const term = query.trim();
    if (!term) {
      return [];
    }
    await load();

    if (fts) {
      const results = await fts.search(term, {
        limit: RESULT_LIMIT,
        snippet: { columns: ['content'], around: 12, tag: 'mark' },
      });
      return groupHits(results.map(result => ({
        section: result,
        title: highlightText(result.title, term),
        snippet: result.snippets?.content
          ? parseMarkedSnippet(result.snippets.content)
          : highlightSnippet(result.content, term),
      })), pageTitles.value);
    }

    const results: FuseResult<SearchSection>[] = fuse?.search(term, { limit: RESULT_LIMIT }) ?? [];
    return groupHits(results.map(({ item, matches }) => ({
      section: item,
      title: highlightText(item.title, term, matches?.find(match => match.key === 'title')),
      snippet: highlightSnippet(item.content, term, matches?.find(match => match.key === 'content')),
    })), pageTitles.value);
  }

  return {
    status,
    load,
    search,
  };
}
