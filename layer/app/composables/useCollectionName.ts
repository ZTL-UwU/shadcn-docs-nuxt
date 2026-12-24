import type { Collections, PageCollections } from '@nuxt/content';
import { getLocaleKey } from '../../utils/locale';

/**
 * Name of a content collection for the active locale (`blog`, or `blog_<locale>` with i18n).
 * `landing` and `blog` are optional, so the generated types may not list them.
 */
export function useCollectionName(kind: 'docs' | 'landing' | 'blog') {
  const { isEnabled, locale } = useShadcnDocsI18n();
  return computed(() =>
    (isEnabled.value ? `${kind}_${getLocaleKey(locale.value)}` : kind) as keyof Collections & keyof PageCollections,
  );
}

/** Name of the docs collection for the active locale (`docs` or `docs_<locale>`). */
export function useDocsCollection() {
  return useCollectionName('docs');
}
