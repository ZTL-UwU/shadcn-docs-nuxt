import type { ContentNavigationItem, PageCollections } from '@nuxt/content';
import type { Ref } from 'vue';
import { getLocaleKey } from '../../utils/locale';
import { transformNavigation } from '../utils/navigation';
import { cachedServerQuery } from '../utils/serverCache';

/**
 * Frontmatter and `.navigation.yml` fields the sidebar reads (all declared in
 * the docs schema). `collapse` is left out on purpose: an unset boolean column
 * reads as `false`, which would override `navigation.collapse`. Folders set it
 * under `navigation:` instead, which Content merges into the item as is.
 */
const NAVIGATION_FIELDS = ['icon', 'navBadges', 'navTruncate', 'sidebar', 'redirect'];

/**
 * Name of the docs collection for the active locale (`docs` or `docs_<locale>`).
 */
export function useDocsCollection() {
  const { isEnabled, locale } = useShadcnDocsI18n();
  return computed(() => (isEnabled.value ? `docs_${getLocaleKey(locale.value)}` : 'docs') as keyof PageCollections);
}

/**
 * Queries the navigation tree of the active locale's docs collection and
 * provides it as `navigation` to the whole app (header, sidebar, search,
 * breadcrumb). Called once by `app.vue` and once by `error.vue`.
 */
export async function useDocsNavigation() {
  const { isEnabled, locale } = useShadcnDocsI18n();
  const collection = useDocsCollection();

  const request = useAsyncData(
    () => `shadcn-docs:navigation:${collection.value}`,
    async () => {
      const target = collection.value;
      const i18nEnabled = isEnabled.value;
      const activeLocale = locale.value;

      return await cachedServerQuery(
        'navigation',
        `${String(target)}:${i18nEnabled ? activeLocale : ''}`,
        () => queryCollectionNavigation(target, NAVIGATION_FIELDS as never[])
          .then(items => transformNavigation(items, i18nEnabled, activeLocale)),
        64,
      );
    },
    {
      watch: [collection],
    },
  );

  // `provide` needs the component instance, which is gone after the `await`
  // (only top-level awaits in `<script setup>` restore it).
  provide('navigation', request.data);
  await request;
  return request.data as Ref<ContentNavigationItem[] | undefined>;
}

/**
 * Reads the navigation tree provided by `useDocsNavigation`.
 */
export function useNavigationTree() {
  return inject<Ref<ContentNavigationItem[] | null | undefined>>('navigation', ref(undefined));
}
