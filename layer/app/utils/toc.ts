import type { TocLink } from '@nuxt/content';

export interface TocItem {
  id: string;
  text: string;
  depth: number;
}

/** Table of contents in reading order. Headings with the id `hide-toc` are left out. */
export function flattenToc(links: TocLink[] = []): TocItem[] {
  return links
    .filter(link => link.id !== 'hide-toc')
    .flatMap(({ id, text, depth, children }) => [{ id, text, depth }, ...flattenToc(children)]);
}
