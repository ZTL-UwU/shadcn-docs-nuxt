<template>
  <div
    class="flex min-h-svh flex-col bg-background text-foreground antialiased"
    :class="{ 'has-sub-header': subNavigationMode === 'header' }"
  >
    <NuxtLoadingIndicator
      v-if="appConfig.docs?.loadingIndicator !== false"
      color="var(--primary)"
    />

    <LazyAppBanner v-if="appConfig.banner?.enable" />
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
      <LazyAppToaster v-if="toasterReady" />
    </ClientOnly>
  </div>
</template>

<script setup lang="ts">
const appConfig = useAppConfig();
const site = useSiteConfig();
const colorMode = useColorMode();
const { forced: forcedColorMode } = useShadcnDocsColorMode();
const { lang, dir } = useShadcnDocsI18n();

const toasterReady = ref(false);
onMounted(() => {
  if ('requestIdleCallback' in window) {
    window.requestIdleCallback(() => {
      toasterReady.value = true;
    }, { timeout: 1000 });
  } else {
    setTimeout(() => {
      toasterReady.value = true;
    }, 0);
  }
});

const { htmlAttrs: themeAttrs } = useThemes();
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
    ...themeAttrs,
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
