<template>
  <div
    v-if="page"
    class="grid grid-cols-1 gap-8"
    :class="showToc ? 'xl:grid-cols-[minmax(0,1fr)_220px]' : ''"
  >
    <article class="docs-content min-w-0 space-y-6">
      <header
        v-if="page.title || page.description"
        class="space-y-2 border-b border-border pb-6"
      >
        <h1
          v-if="page.title"
          class="text-3xl font-semibold tracking-tight text-foreground"
        >
          {{ page.title }}
        </h1>
        <p
          v-if="page.description"
          class="text-base text-muted-foreground"
        >
          {{ page.description }}
        </p>
      </header>

      <ContentRenderer
        :value="page"
        :data="appConfig.docs?.data"
        class="space-y-4 text-sm leading-7 text-foreground/90"
      />

      <nav
        v-if="showPrevNext && (surround?.[0] || surround?.[1])"
        aria-label="Pagination"
        class="grid grid-cols-1 gap-4 border-t border-border pt-6 sm:grid-cols-2"
      >
        <NuxtLink
          v-if="surround?.[0]"
          :to="surround[0].path"
          class="rounded-lg border border-border p-4 text-left transition-colors hover:bg-muted/50"
        >
          <span class="block text-xs text-muted-foreground">Previous</span>
          <span class="mt-1 block text-sm font-medium text-foreground">{{ surround[0].title }}</span>
        </NuxtLink>
        <div v-else />

        <NuxtLink
          v-if="surround?.[1]"
          :to="surround[1].path"
          class="rounded-lg border border-border p-4 text-right transition-colors hover:bg-muted/50"
        >
          <span class="block text-xs text-muted-foreground">Next</span>
          <span class="mt-1 block text-sm font-medium text-foreground">{{ surround[1].title }}</span>
        </NuxtLink>
      </nav>
    </article>

    <aside
      v-if="showToc"
      class="hidden xl:block"
    >
      <div class="sticky top-(--docs-offset) max-h-[calc(100svh-var(--docs-offset))] overflow-y-auto pl-4">
        <DocsAsideRight :page="page" />
      </div>
    </aside>
  </div>
</template>

<script setup lang="ts">
import type { Collections, ContentNavigationItem } from '@nuxt/content';
import type { DocsPageBase } from '../../types';
import { kebabCase } from 'scule';
import { withoutTrailingSlash } from 'ufo';
import { getLocaleKey } from '../../../utils/locale';
import { findPageBreadcrumbs } from '../../utils/navigation';

definePageMeta({
  layout: 'docs',
});

const route = useRoute();
const appConfig = useAppConfig();
const { locale, isEnabled } = useShadcnDocsI18n();
const navigation = inject<Ref<ContentNavigationItem[] | null | undefined>>('navigation');

const normalizedPath = computed(() => withoutTrailingSlash(route.path) || '/');
const collectionName = computed(() =>
  isEnabled.value ? `docs_${getLocaleKey(locale.value)}` : 'docs',
);

const [{ data: page }, { data: surround }] = await Promise.all([
  useAsyncData(
    () => `docs:${collectionName.value}:${kebabCase(normalizedPath.value)}`,
    () => queryCollection(collectionName.value as keyof Collections)
      .path(normalizedPath.value)
      .first() as Promise<DocsPageBase | null>,
    { watch: [normalizedPath, collectionName] },
  ),
  useAsyncData(
    () => `docs-surround:${collectionName.value}:${kebabCase(normalizedPath.value)}`,
    () => queryCollectionItemSurroundings(
      collectionName.value as keyof Collections,
      normalizedPath.value,
      { fields: ['description'] },
    ),
    { watch: [normalizedPath, collectionName] },
  ),
]);

if (!page.value) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Page not found',
    fatal: true,
  });
}

const showToc = computed(() =>
  !page.value?.fullpage
  && page.value?.toc !== false
  && appConfig.toc?.enable !== false
  && route.meta.toc !== false,
);

const showPrevNext = computed(() => page.value?.prevNext !== false);

const title = computed(() => page.value?.seo?.title || page.value?.title);
const description = computed(() => page.value?.seo?.description || page.value?.description);
const breadcrumbs = computed(() => findPageBreadcrumbs(navigation?.value ?? undefined, page.value?.path || ''));

useSeo({
  title,
  description,
  type: 'article',
  ogImage: computed(() => page.value?.seo?.ogImage),
  modifiedAt: computed(() => page.value?.modifiedAt),
  breadcrumbs,
});
</script>
