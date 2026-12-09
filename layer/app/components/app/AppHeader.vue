<template>
  <header
    class="sticky top-0 z-40 h-(--header-height) w-full bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60"
    :class="{ 'border-b border-border': appConfig.header?.border !== false }"
    data-slot="app-header"
  >
    <div class="mx-auto flex h-full w-full max-w-(--container-max-width) items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
      <NuxtLink
        :to="localePath('/')"
        class="inline-flex items-center gap-2 text-sm font-semibold tracking-tight text-foreground"
      >
        <span>{{ appConfig.header?.title || site.name || 'Docs' }}</span>
      </NuxtLink>

      <!-- Placeholder chrome: P2A replaces AppHeader with full nav, search trigger, logo menu, and mobile sheet -->
      <div class="flex items-center gap-1.5">
        <nav
          v-if="isEnabled && locales.length > 1"
          aria-label="Language"
          class="flex items-center gap-1"
        >
          <NuxtLink
            v-for="loc in locales"
            :key="loc.code"
            :to="switchLocalePath(loc.code) || '/'"
            :aria-current="loc.code === locale ? 'page' : undefined"
            class="inline-flex h-7 items-center rounded-md px-2 text-xs font-medium transition-colors"
            :class="loc.code === locale
              ? 'bg-secondary text-secondary-foreground'
              : 'text-muted-foreground hover:bg-muted hover:text-foreground'"
          >
            {{ loc.name || loc.code }}
          </NuxtLink>
        </nav>

        <UiButton
          v-if="!forcedColorMode"
          variant="ghost"
          size="icon-sm"
          :aria-label="t('theme.title')"
          @click="toggleColorMode"
        >
          <Icon name="lucide:moon" class="size-4 dark:hidden" />
          <Icon name="lucide:sun" class="hidden size-4 dark:block" />
        </UiButton>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
const appConfig = useAppConfig();
const site = useSiteConfig();
const colorMode = useColorMode();
const { forced: forcedColorMode } = useShadcnDocsColorMode();
const { isEnabled, locale, locales, localePath, switchLocalePath, t } = useShadcnDocsI18n();

function toggleColorMode() {
  colorMode.preference = colorMode.value === 'dark' ? 'light' : 'dark';
}
</script>
