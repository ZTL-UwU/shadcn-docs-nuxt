<template>
  <div
    v-if="page"
    data-slot="landing"
    class="mx-auto w-full max-w-(--container-max-width) px-4 pb-16 sm:px-6 md:pb-24 lg:px-8"
  >
    <ContentRenderer
      :value="page"
      :data="appConfig.docs?.data"
      class="docs-content"
    >
      <template #empty>
        <section class="mx-auto flex max-w-3xl flex-col items-center gap-4 py-12 text-center md:py-20">
          <h1 class="text-4xl font-semibold tracking-tight text-balance md:text-5xl">
            {{ page.title || site.name }}
          </h1>
          <p
            v-if="page.description"
            class="max-w-2xl text-lg text-balance text-muted-foreground"
          >
            {{ page.description }}
          </p>
          <div
            v-if="firstPage"
            class="flex flex-wrap justify-center gap-2 pt-2"
          >
            <UiButton as-child>
              <AppLink :to="firstPage">
                {{ t('docs.getStarted') }}
                <Icon name="lucide:arrow-right" />
              </AppLink>
            </UiButton>
            <UiButton
              v-if="appConfig.search?.enable !== false"
              variant="outline"
              @click="setOpen(true)"
            >
              <Icon name="lucide:search" />
              {{ t('search.button') }}
            </UiButton>
          </div>
        </section>
      </template>
    </ContentRenderer>
  </div>
</template>

<script setup lang="ts">
import type { Collections } from '@nuxt/content';
import type { DocsPageBase } from '../types';
import { withoutTrailingSlash } from 'ufo';
import { getLocaleKey } from '../../utils/locale';
import { getFirstPagePath } from '../composables/useSubNavigation';

const route = useRoute();
const appConfig = useAppConfig();
const site = useSiteConfig();
const { locale, isEnabled, t } = useShadcnDocsI18n();
const { setOpen } = useContentSearch();
const navigation = useNavigationTree();

const normalizedPath = computed(() => withoutTrailingSlash(route.path) || '/');
const collectionName = computed(() =>
  isEnabled.value ? `landing_${getLocaleKey(locale.value)}` : 'landing',
);

const { data: page } = await useAsyncData(
  () => `landing:${collectionName.value}:${normalizedPath.value}`,
  () => queryCollection(collectionName.value as keyof Collections)
    .path(normalizedPath.value)
    .first() as Promise<DocsPageBase | null>,
  { watch: [normalizedPath, collectionName] },
);

if (!page.value) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Page not found',
    fatal: true,
  });
}

const firstPage = computed(() => {
  const first = navigation.value?.[0];
  return first ? getFirstPagePath(first) : undefined;
});

const title = computed(() => page.value?.seo?.title || page.value?.title);
const description = computed(() => page.value?.seo?.description || page.value?.description);

useSeo({
  title,
  description,
  type: 'website',
  ogImage: computed(() => page.value?.seo?.ogImage),
  collection: 'landing',
});
</script>
