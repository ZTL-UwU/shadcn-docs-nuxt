<template>
  <nav
    v-if="items.length"
    :aria-label="t('nav.label')"
    data-slot="docs-navigation"
    class="group/docs-nav"
  >
    <DocsNavigationList
      :items="items"
      :level="0"
    />
  </nav>
</template>

<script setup lang="ts">
import type { ContentNavigationItem } from '@nuxt/content';

defineProps<{
  items: ContentNavigationItem[];
}>();

const { t } = useShadcnDocsI18n();
</script>
