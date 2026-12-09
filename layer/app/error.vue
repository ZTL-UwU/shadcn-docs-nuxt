<template>
  <div class="flex min-h-svh flex-col bg-background text-foreground antialiased">
    <AppBanner />
    <AppHeader />

    <main class="mx-auto flex w-full max-w-(--container-max-width) flex-1 flex-col items-center justify-center px-4 sm:px-6 lg:px-8">
      <AppError
        :status-code="statusCode"
        :title="errorTitle"
        :description="errorDescription"
        @home="handleBackHome"
      />
    </main>

    <LazyAppFooter hydrate-on-visible />

    <ClientOnly>
      <AppSearch v-if="appConfig.search?.enable !== false" />
      <UiToaster />
    </ClientOnly>
  </div>
</template>

<script setup lang="ts">
import type { NuxtError } from '#app';
import 'vue-sonner/style.css';

const props = defineProps<{
  error: NuxtError;
}>();

const appConfig = useAppConfig();
const { lang, dir, localePath, t } = useShadcnDocsI18n();

const themeCookie = useCookie<string>('shadcn-docs:theme');
const radiusCookie = useCookie<number>('shadcn-docs:radius');
const activeTheme = computed(() => themeCookie.value || appConfig.theme?.color || 'neutral');
const activeRadius = computed(() => radiusCookie.value ?? appConfig.theme?.radius ?? 0.625);

useHead({
  htmlAttrs: {
    lang,
    dir,
    'data-theme': activeTheme,
    'style': computed(() => `--radius: ${activeRadius.value}rem;`),
  },
});

const statusCode = computed(() => props.error.statusCode || 500);
const isNotFound = computed(() => statusCode.value === 404);

const errorTitle = computed(() =>
  isNotFound.value ? t('common.error.title') : (props.error.statusMessage || t('common.error.title')),
);
const errorDescription = computed(() =>
  isNotFound.value ? t('common.error.description') : (props.error.message || t('common.error.description')),
);

useSeoMeta({
  title: errorTitle,
  description: errorDescription,
});

// The header's mobile menu and the search dialog read the navigation tree.
await useDocsNavigation();

function handleBackHome() {
  clearError({ redirect: localePath('/') });
}
</script>
