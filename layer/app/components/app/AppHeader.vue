<template>
  <header
    data-slot="app-header"
    class="sticky top-(--banner-height) z-40 w-full bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/80 max-lg:[html:has([data-slot=docs-aside-mobile-bar])_&]:backdrop-filter-none"
    :class="appConfig.header?.border !== false && 'border-b'"
  >
    <div class="mx-auto flex h-(--header-height) w-full max-w-(--container-max-width) items-center gap-2 px-4 sm:px-6 lg:px-8">
      <AppHeaderMobileMenu class="-ml-2 lg:hidden" />

      <!--
        The logo, the nav and the language menu render on the server and hydrate
        when the browser is idle, which keeps their menu code out of the entry
        chunk. The nav marks the active link, so a route change before it
        hydrates remounts it instead (`navKey`).
      -->
      <LazyAppHeaderLogo hydrate-on-idle />

      <LazyAppHeaderNav
        :key="navKey"
        hydrate-on-idle
        class="hidden lg:flex"
        :class="{
          'ml-4': align === 'start',
          'flex-1 justify-center': align === 'center',
          'ml-auto': align === 'end',
        }"
        @hydrated="navHydrated = true"
      />

      <div
        class="flex shrink-0 items-center gap-1.5"
        :class="align === 'center' ? 'ml-auto lg:ml-0' : 'ml-auto'"
      >
        <AppSearchButton
          v-if="showSearch"
          :variant="searchVariant"
          :class="searchVariant === 'input' && 'md:w-48 lg:w-56 xl:w-64'"
        />

        <div class="flex items-center gap-0.5">
          <LazyLanguageSelect hydrate-on-idle />
          <LazyThemePopover hydrate-on-idle />
          <DarkModeToggle />
          <template v-if="hasLinks">
            <UiSeparator
              orientation="vertical"
              class="mx-1 h-4! self-center! max-sm:hidden"
            />
            <div class="flex items-center gap-0.5 max-sm:hidden">
              <AppHeaderLinks />
            </div>
          </template>
        </div>
      </div>
    </div>

    <LazyAppHeaderBottom v-if="subNavigationMode === 'header'" />
  </header>
</template>

<script setup lang="ts">
const appConfig = useAppConfig();
const route = useRoute();
const { subNavigationMode } = useSubNavigation();

const navKey = ref(route.path);
const navHydrated = ref(false);
watch(() => route.path, (path) => {
  if (!navHydrated.value) {
    navKey.value = path;
  }
});

const align = computed(() => appConfig.navigation?.headerAlign ?? 'start');
const showSearch = computed(() => appConfig.search?.enable !== false && !appConfig.search?.inAside);
const searchVariant = computed(() => appConfig.search?.style === 'button' ? 'button' : 'input');
const hasLinks = computed(() => !!(
  appConfig.header?.links?.length
  || Object.values(appConfig.socials ?? {}).some(Boolean)
  || (appConfig.github && appConfig.github.url)
));
</script>
