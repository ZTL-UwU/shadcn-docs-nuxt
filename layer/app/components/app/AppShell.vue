<template>
  <div
    class="flex min-h-svh flex-col bg-background text-foreground antialiased"
    :class="{ 'has-sub-header': subNavigationMode === 'header' }"
  >
    <NuxtLoadingIndicator
      v-if="showLoadingIndicator && appConfig.docs?.loadingIndicator !== false"
      color="var(--primary)"
    />

    <LazyAppBanner v-if="appConfig.banner?.enable" />
    <AppHeader v-if="showHeader" />

    <slot />

    <LazyAppFooter
      v-if="showFooter"
      hydrate-on-visible
    />

    <ClientOnly>
      <AppSearch v-if="appConfig.search?.enable !== false" />
      <LazyAppToaster v-if="toasterReady" />
    </ClientOnly>
  </div>
</template>

<script setup lang="ts">
withDefaults(defineProps<{
  showHeader?: boolean;
  showFooter?: boolean;
  showLoadingIndicator?: boolean;
}>(), {
  showHeader: true,
  showFooter: true,
  showLoadingIndicator: false,
});

const appConfig = useAppConfig();
const colorMode = useColorMode();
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

const { htmlAttrs: themeAttrs, forcedColorMode } = useThemes();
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

// Header, mobile menu, search, and page breadcrumbs inject the navigation tree.
const navigation = await useDocsNavigation();
const { subNavigationMode } = useSubNavigation(navigation);
</script>
