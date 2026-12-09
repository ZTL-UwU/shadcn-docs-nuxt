<template>
  <div class="mx-auto w-full max-w-(--container-max-width) px-4 py-12 sm:px-6 lg:px-8">
    <ContentRenderer
      v-if="page"
      :value="page"
      :data="appConfig.docs?.data"
      class="space-y-6"
    />
  </div>
</template>

<script setup lang="ts">
import type { Collections } from '@nuxt/content';
import type { DocsPageBase } from '../types';
import { withoutTrailingSlash } from 'ufo';
import { getLocaleKey } from '../../utils/locale';

const route = useRoute();
const appConfig = useAppConfig();
const { locale, isEnabled } = useShadcnDocsI18n();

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

const title = computed(() => page.value?.seo?.title || page.value?.title);
const description = computed(() => page.value?.seo?.description || page.value?.description);

useSeo({
  title,
  description,
  type: 'website',
  ogImage: computed(() => page.value?.seo?.ogImage),
});
</script>
