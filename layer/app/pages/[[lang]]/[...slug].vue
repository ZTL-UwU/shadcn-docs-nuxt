<template>
  <div
    v-if="page"
    data-slot="docs-page"
    :data-docs-aside="showLeftAside ? undefined : 'false'"
    class="flex items-start gap-8 xl:gap-10"
  >
    <article
      class="min-w-0 flex-1 pb-16"
      :class="isFullpage ? 'pt-8 lg:pt-10' : 'pt-6 lg:pt-8'"
    >
      <LazyDocsAsideMobileBar
        v-if="showToc"
        :key="mobileBarKey"
        :links="tocLinks"
        hydrate-on-media-query="not all and (min-width: 64rem)"
        class="-mt-6 mb-6"
        @hydrated="mobileBarHydrated = true"
      />

      <DocsPageHeader
        v-if="!isFullpage && opening"
        :page="opening.header"
      >
        <template #links>
          <LazyDocsPageHeaderLinks
            :path="page.path"
            hydrate-on-idle
          />
        </template>
      </DocsPageHeader>

      <div
        class="docs-content wrap-break-word"
        :class="!isFullpage && 'mt-8'"
      >
        <ContentRenderer
          :value="isFullpage || !opening ? page : opening.content"
          :data="appConfig.docs?.data"
        >
          <template #empty>
            <UiEmpty class="border">
              <UiEmptyHeader>
                <UiEmptyMedia variant="icon">
                  <Icon name="lucide:file-pen-line" />
                </UiEmptyMedia>
                <UiEmptyTitle>{{ t('docs.empty.title') }}</UiEmptyTitle>
                <UiEmptyDescription>
                  {{ t('docs.empty.description', { fileLink: sourceFile }) }}
                </UiEmptyDescription>
              </UiEmptyHeader>
            </UiEmpty>
          </template>
        </ContentRenderer>
      </div>

      <div class="mt-12 flex flex-col gap-8">
        <LazyDocsEditLinks
          v-if="showEditLink"
          :page="page"
          hydrate-on-visible
        />
        <LazyDocsSurround
          v-if="showPrevNext"
          :surround="surround"
          hydrate-on-visible
        />
        <!-- The right aside, which holds the ad on wide screens, is hidden below `lg`. -->
        <LazyDocsCarbonAds
          v-if="showMobileAds"
          hydrate-on-media-query="not all and (min-width: 64rem)"
          class="mx-auto max-w-sm lg:hidden"
        />
      </div>
    </article>

    <LazyDocsAsideRight
      v-if="showToc"
      :key="rightAsideKey"
      :links="tocLinks"
      hydrate-on-media-query="(min-width: 64rem)"
      @hydrated="rightAsideHydrated = true"
    />
  </div>
</template>

<script setup lang="ts">
import type { ContentNavigationItem } from '@nuxt/content';
import type { DocsPageBase } from '../../types';
import { withoutTrailingSlash } from 'ufo';
import { findPageBreadcrumbs } from '../../utils/navigation';
import { withoutRepeatedOpening } from '../../utils/pageOpening';
import { cachedServerQuery } from '../../utils/serverCache';

definePageMeta({
  layout: 'docs',
});

const route = useRoute();
const appConfig = useAppConfig();
const { t } = useShadcnDocsI18n();
const navigation = useNavigationTree();
const collectionName = useDocsCollection();

const normalizedPath = computed(() => withoutTrailingSlash(route.path) || '/');

// Server markup rendered for an earlier route must not be hydrated against a
// newer one, so until a media-gated aside hydrates, a route change remounts it.
const mobileBarKey = ref(route.path);
const mobileBarHydrated = ref(false);
const rightAsideKey = ref(route.path);
const rightAsideHydrated = ref(false);
watch(() => route.path, (path) => {
  if (!mobileBarHydrated.value) {
    mobileBarKey.value = path;
  }
  if (!rightAsideHydrated.value) {
    rightAsideKey.value = path;
  }
});

const [{ data: page }, { data: surround }] = await Promise.all([
  useAsyncData(
    () => `docs:${collectionName.value}:${normalizedPath.value}`,
    () => {
      const targetCollection = collectionName.value;
      const targetPath = normalizedPath.value;
      return cachedServerQuery(
        'docs-page',
        `${String(targetCollection)}:${targetPath}`,
        () => queryCollection(targetCollection).path(targetPath).first() as Promise<DocsPageBase | null>,
      );
    },
    { watch: [normalizedPath, collectionName] },
  ),
  useAsyncData(
    () => `docs-surround:${collectionName.value}:${normalizedPath.value}`,
    () => {
      const targetCollection = collectionName.value;
      const targetPath = normalizedPath.value;
      return cachedServerQuery<ContentNavigationItem[]>(
        'docs-surround',
        `${String(targetCollection)}:${targetPath}`,
        () => queryCollectionItemSurroundings(
          targetCollection,
          targetPath,
          { fields: ['description'] },
        ),
      );
    },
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

const isFullpage = computed(() => !!page.value?.fullpage);
const opening = computed(() => page.value ? withoutRepeatedOpening(page.value) : undefined);
const showLeftAside = computed(() => !isFullpage.value && page.value?.aside !== false);
const tocLinks = computed(() => page.value?.body?.toc?.links ?? []);
const showToc = computed(() =>
  !isFullpage.value
  && page.value?.toc !== false
  && appConfig.toc?.enable !== false
  && route.meta.toc !== false,
);
const showMobileAds = computed(() =>
  showToc.value && !!appConfig.toc?.carbonAds?.enable && !appConfig.toc.carbonAds.disableInMobile,
);
const showPrevNext = computed(() => !isFullpage.value && page.value?.prevNext !== false);
const showEditLink = computed(() => !isFullpage.value && page.value?.editLink !== false);
const sourceFile = computed(() => page.value ? `content/${page.value.stem}.${page.value.extension}` : '');

const title = computed(() => page.value?.seo?.title || page.value?.title);
const description = computed(() => page.value?.seo?.description || page.value?.description);
const breadcrumbs = computed(() => findPageBreadcrumbs(navigation.value ?? undefined, page.value?.path || ''));

useSeo({
  title,
  description,
  type: 'article',
  ogImage: computed(() => page.value?.seo?.ogImage),
  modifiedAt: computed(() => page.value?.modifiedAt),
  breadcrumbs,
  collection: 'docs',
});
</script>
