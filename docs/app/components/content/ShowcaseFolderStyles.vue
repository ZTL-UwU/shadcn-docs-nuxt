<template>
  <div
    data-slot="showcase-folder-styles"
    class="my-6 grid gap-4 sm:grid-cols-3"
  >
    <figure
      v-for="column in columns"
      :key="column.style"
      class="flex min-w-0 flex-col overflow-hidden rounded-xl border"
    >
      <figcaption class="border-b px-4 py-2 font-mono text-xs text-muted-foreground">
        {{ column.style }}
      </figcaption>
      <div class="p-3">
        <DocsNavigation :items="column.items" />
      </div>
    </figure>
  </div>
</template>

<script setup lang="ts">
import type { ContentNavigationItem } from '@nuxt/content';

type FolderStyle = 'default' | 'tree' | 'group';

/**
 * The current section of the sidebar drawn once per folder style. Folder
 * paths get a suffix so opening or closing a folder here leaves the real
 * sidebar alone.
 */
const STYLES: FolderStyle[] = ['default', 'tree', 'group'];

const route = useRoute();
const navigation = useNavigationTree();

const section = computed(() => {
  const items = navigation.value ?? [];
  const current = items.find(item => item.children?.length && isPathWithin(route.path, item.path));
  return current?.children ?? items;
});

function withStyle(items: ContentNavigationItem[], style: FolderStyle): ContentNavigationItem[] {
  return items.map(item => item.children?.length
    ? {
        ...item,
        path: `${item.path}#showcase-${style}`,
        sidebar: { style },
        children: withStyle(item.children, style),
      }
    : item);
}

const columns = computed(() => STYLES.map(style => ({
  style,
  items: withStyle(section.value, style),
})));
</script>
