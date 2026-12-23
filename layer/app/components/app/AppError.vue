<template>
  <UiEmpty
    data-slot="app-error"
    class="mx-auto max-w-lg border-0 py-16"
  >
    <UiEmptyHeader>
      <p class="font-mono text-6xl font-semibold tracking-tighter text-muted-foreground tabular-nums">
        {{ statusCode }}
      </p>
      <UiEmptyTitle class="text-2xl font-semibold tracking-tight">
        <h1>{{ title }}</h1>
      </UiEmptyTitle>
      <UiEmptyDescription>
        {{ description }}
      </UiEmptyDescription>
    </UiEmptyHeader>
    <UiEmptyContent class="flex-row justify-center gap-2">
      <UiButton @click="emit('home')">
        <Icon name="lucide:arrow-left" />
        {{ t('common.backToHome') }}
      </UiButton>
      <UiButton
        v-if="showSearch"
        variant="outline"
        @click="setOpen(true)"
      >
        <Icon name="lucide:search" />
        {{ t('search.button') }}
      </UiButton>
    </UiEmptyContent>
  </UiEmpty>
</template>

<script setup lang="ts">
const props = defineProps<{
  statusCode?: number;
  title: string;
  description: string;
}>();

const emit = defineEmits<{
  home: [];
}>();

const appConfig = useAppConfig();
const { t } = useShadcnDocsI18n();
const { setOpen } = useContentSearch();

const showSearch = computed(() => props.statusCode === 404 && appConfig.search?.enable !== false);
</script>
