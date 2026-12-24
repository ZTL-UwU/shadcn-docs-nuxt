<template>
  <div
    v-if="showSearch || hasSections"
    data-slot="docs-aside-left-top"
    class="mb-4 flex flex-col gap-4"
  >
    <AppSearchButton
      v-if="showSearch"
      :collapsible="false"
      class="w-full"
    />

    <DocsSectionLinks v-if="hasSections" />
  </div>
</template>

<script setup lang="ts">
const appConfig = useAppConfig();
const { subNavigationMode, sections } = useSubNavigation();

const showSearch = computed(() => appConfig.search?.enable !== false && !!appConfig.search?.inAside);
const hasSections = computed(() => subNavigationMode.value === 'aside' && sections.value.length > 0);
</script>
