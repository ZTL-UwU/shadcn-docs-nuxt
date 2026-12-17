<template>
  <ul
    data-slot="docs-navigation-list"
    :data-level="level"
    class="flex min-w-0 flex-col gap-0.5"
  >
    <DocsNavigationItem
      v-for="item in items"
      :key="item.path"
      :item="item"
      :level="level"
    />
  </ul>
</template>

<script setup lang="ts">
import type { ContentNavigationItem } from '@nuxt/content';

defineProps<{
  items: ContentNavigationItem[];
  level: number;
}>();
</script>
