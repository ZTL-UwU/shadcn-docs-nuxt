<template>
  <div class="flex min-h-svh flex-col bg-background text-foreground antialiased">
    <AppHeader />

    <main class="mx-auto flex w-full max-w-(--container-max-width) flex-1 flex-col items-center justify-center px-4 py-16 text-center sm:px-6 lg:px-8">
      <p class="text-sm font-medium text-muted-foreground">
        {{ error.statusCode || 404 }}
      </p>
      <h1 class="mt-2 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
        {{ errorTitle }}
      </h1>
      <p class="mt-3 max-w-md text-sm text-muted-foreground">
        {{ errorDescription }}
      </p>
      <div class="mt-6">
        <UiButton @click="handleBackHome">
          {{ t('common.backToHome') }}
        </UiButton>
      </div>
    </main>

    <AppFooter />
  </div>
</template>

<script setup lang="ts">
import type { NuxtError } from '#app';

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

const errorTitle = computed(() =>
  props.error.statusCode === 404 ? t('common.error.title') : (props.error.statusMessage || t('common.error.title')),
);
const errorDescription = computed(() =>
  props.error.statusCode === 404 ? t('common.error.description') : (props.error.message || t('common.error.description')),
);

useSeoMeta({
  title: errorTitle,
  description: errorDescription,
});

function handleBackHome() {
  clearError({ redirect: localePath('/') });
}
</script>
