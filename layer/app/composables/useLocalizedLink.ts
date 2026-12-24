import type { MaybeRefOrGetter } from 'vue';
import type { RouteLocationRaw } from 'vue-router';

const EXTERNAL_RE = /^(?:[a-z][a-z\d+\-.]*:|\/\/)/i;

/**
 * True for URLs with a scheme (`https:`, `mailto:`, `tel:`…) or protocol-relative links (`//…`).
 */
export function isExternalLink(to: RouteLocationRaw | undefined | null): boolean {
  return typeof to === 'string' && EXTERNAL_RE.test(to);
}

/**
 * Localizes a site-absolute internal path (`/guide` becomes `/zh-cn/guide` on Chinese
 * pages). External URLs, hash/relative links, route objects, and paths that already
 * carry a locale prefix pass through unchanged.
 */
export function useLocalizedLink(to: MaybeRefOrGetter<RouteLocationRaw | undefined | null>) {
  const { isEnabled, locales, localePath } = useShadcnDocsI18n();

  return computed<RouteLocationRaw | undefined>(() => {
    const value = toValue(to) ?? undefined;
    if (typeof value !== 'string' || !value.startsWith('/') || isExternalLink(value) || !isEnabled.value) {
      return value;
    }
    const firstSegment = value.split(/[/?#]/)[1]?.toLowerCase();
    if (firstSegment && locales.some(locale => locale.code === firstSegment)) {
      return value;
    }
    // The hash is already percent-encoded, and `localePath` would encode it again.
    const hashIndex = value.indexOf('#');
    return hashIndex === -1
      ? localePath(value)
      : `${localePath(value.slice(0, hashIndex))}${value.slice(hashIndex)}`;
  });
}
