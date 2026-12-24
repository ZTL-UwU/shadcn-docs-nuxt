<template>
  <DocsPageHeader
    data-slot="showcase-page-header"
    title-as="h2"
    :page="page"
  />
</template>

<script setup lang="ts">
import type { DocsPageBase, PageAuthor, PageBadge } from 'shadcn-docs-nuxt';

/**
 * Live preview of the page header for the current page, with the given
 * front matter `badges` and `authors` instead of the page's own.
 */
const props = defineProps<{
  badges?: PageBadge[];
  authors?: PageAuthor[];
}>();

const route = useRoute();
const navigation = useNavigationTree();

const page = computed(() => {
  const path = normalizePath(route.path);
  return {
    path,
    title: findNavItemByPath(navigation.value ?? undefined, path)?.title ?? '',
    badges: props.badges,
    authors: props.authors,
  } as DocsPageBase;
});
</script>
