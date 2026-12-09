<template>
  <div
    class="flex min-h-svh flex-col bg-background text-foreground antialiased"
    :class="{ 'has-sub-header': subNavigationMode === 'header' }"
  >
    <NuxtLoadingIndicator
      v-if="appConfig.docs?.loadingIndicator !== false"
      color="var(--primary)"
    />

    <AppBanner />
    <AppHeader v-if="$route.meta.header !== false" />

    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>

    <LazyAppFooter
      v-if="$route.meta.footer !== false"
      hydrate-on-visible
    />

    <ClientOnly>
      <AppSearch v-if="appConfig.search?.enable !== false" />
      <UiToaster />
    </ClientOnly>
  </div>
</template>

<script setup lang="ts">
import 'vue-sonner/style.css';

const appConfig = useAppConfig();
const site = useSiteConfig();
const colorMode = useColorMode();
const { forced: forcedColorMode } = useShadcnDocsColorMode();
const { lang, dir } = useShadcnDocsI18n();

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

const navigation = await useDocsNavigation();

const { subNavigationMode } = useSubNavigation(navigation);
</script>
