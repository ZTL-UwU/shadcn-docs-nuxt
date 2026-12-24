<template>
  <AppShell>
    <main
      id="main-content"
      tabindex="-1"
      class="outline-none mx-auto flex w-full max-w-(--container-max-width) flex-1 flex-col items-center justify-center px-4 sm:px-6 lg:px-8"
    >
      <LazyAppError
        :status-code="statusCode"
        :title="errorTitle"
        :description="errorDescription"
        @home="handleBackHome"
      />
    </main>
  </AppShell>
</template>

<script setup lang="ts">
import type { NuxtError } from '#app';

const props = defineProps<{
  error: NuxtError;
}>();

const appConfig = useAppConfig();
const { localePath, t } = useShadcnDocsI18n();

const statusCode = computed(() => props.error.statusCode || 500);
const isNotFound = computed(() => statusCode.value === 404);

const errorTitle = computed(() =>
  isNotFound.value ? t('common.error.title') : (props.error.statusMessage || t('common.error.title')),
);
const errorDescription = computed(() =>
  isNotFound.value ? t('common.error.description') : (props.error.message || t('common.error.description')),
);

useSeoMeta({
  titleTemplate: appConfig.seo?.titleTemplate,
  title: errorTitle,
  description: errorDescription,
});

function handleBackHome() {
  clearError({ redirect: localePath('/') });
}
</script>
