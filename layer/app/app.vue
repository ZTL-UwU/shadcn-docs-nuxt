<template>
  <div
    class="flex min-h-svh flex-col bg-background text-foreground antialiased"
    :class="{ 'has-sub-header': subNavigationMode === 'header' }"
  >
    <NuxtLoadingIndicator
      v-if="appConfig.docs?.loadingIndicator !== false"
      color="var(--primary)"
    />

    <AppHeader v-if="$route.meta.header !== false" />

    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>

    <AppFooter v-if="$route.meta.footer !== false" />

    <ClientOnly>
      <UiSonner />
    </ClientOnly>
  </div>
</template>

<script setup lang="ts">
import type { ContentNavigationItem, PageCollections } from '@nuxt/content';
import { getLocaleKey } from '../utils/locale';
import { transformNavigation } from './utils/navigation';
import 'vue-sonner/style.css';

const appConfig = useAppConfig();
const site = useSiteConfig();
const colorMode = useColorMode();
const { forced: forcedColorMode } = useShadcnDocsColorMode();
const { isEnabled, locale, lang, dir } = useShadcnDocsI18n();

const themeCookie = useCookie<string>('shadcn-docs:theme');
const radiusCookie = useCookie<number>('shadcn-docs:radius');
const activeTheme = computed(() => themeCookie.value || appConfig.theme?.color || 'neutral');
const activeRadius = computed(() => radiusCookie.value ?? appConfig.theme?.radius ?? 0.625);
const favicon = computed(() => appConfig.header?.logo?.favicon || '/favicon.ico');

useHead({
  meta: [
    { name: 'viewport', content: 'width=device-width, initial-scale=1' },
  ],
  link: [
    { rel: 'icon', href: favicon },
  ],
  htmlAttrs: {
    lang,
    dir,
    'data-theme': activeTheme,
    'style': computed(() => `--radius: ${activeRadius.value}rem;`),
  },
});

useSeoMeta({
  titleTemplate: appConfig.seo?.titleTemplate,
  title: appConfig.seo?.title,
  description: appConfig.seo?.description,
  ogSiteName: site.name,
  twitterCard: 'summary_large_image',
});

const toggleColorModeShortcut = computed(() => appConfig.docs?.shortcuts?.toggleColorMode ?? 'd');
useShortcuts(computed(() => {
  const key = toggleColorModeShortcut.value;
  if (!key) {
    return {};
  }
  return {
    [key]: () => {
      if (forcedColorMode) {
        return;
      }
      colorMode.preference = colorMode.value === 'dark' ? 'light' : 'dark';
    },
  };
}));

const collectionName = computed(() =>
  isEnabled.value ? `docs_${getLocaleKey(locale.value)}` : 'docs',
);

const { data: navigation } = await useAsyncData(
  () => `navigation:${collectionName.value}`,
  () => queryCollectionNavigation(
    collectionName.value as keyof PageCollections,
    ['icon', 'navBadges', 'navTruncate', 'collapse', 'sidebar', 'redirect'] as never[],
  ),
  {
    transform: (data: ContentNavigationItem[]) => transformNavigation(data, isEnabled.value, locale.value),
    watch: [locale],
  },
);

provide('navigation', navigation);

const { subNavigationMode } = useSubNavigation(navigation);
</script>
