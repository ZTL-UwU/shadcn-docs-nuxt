<template>
  <div
    data-slot="showcase-navigation"
    class="w-full max-w-60"
  >
    <DocsNavigation :items="items" />
  </div>
</template>

<script setup lang="ts">
import type { ContentNavigationItem } from '@nuxt/content';

/**
 * Live preview of sidebar items, written as navigation items in the props.
 */
defineProps<{
  items: ContentNavigationItem[];
}>();
</script>
