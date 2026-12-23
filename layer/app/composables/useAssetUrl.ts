import { hasProtocol, withBase } from 'ufo';

/**
 * Resolves files from `public/` for plain `<img>` and `<link>` tags. Vue Router and
 * Nuxt Image add `app.baseURL` themselves, a hand-written `/logo.svg` does not, so it
 * would break on sites served from a subpath such as GitHub Pages.
 */
export function useAssetUrl() {
  const { baseURL } = useRuntimeConfig().app;

  return (url: string) => url.startsWith('/') && !hasProtocol(url, { acceptRelative: true })
    ? withBase(url, baseURL)
    : url;
}
