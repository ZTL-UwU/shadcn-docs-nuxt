<template>
  <div
    data-slot="showcase-docs-page"
    role="figure"
    :aria-label="page.title"
    class="overflow-hidden rounded-xl border border-border bg-background text-left"
  >
    <div class="grid" :class="[columns]">
      <div
        v-if="sidebar.length"
        class="hidden border-r border-border p-3 md:block"
      >
        <DocsNavigation :items="sidebar" />
      </div>
      <div class="min-w-0 px-5 py-6 sm:px-8 sm:py-8">
        <DocsPageHeader
          :page="page"
          title-as="h2"
        />
        <div class="docs-content mt-6">
          <slot />
        </div>
      </div>
      <div
        v-if="tocLinks.length"
        class="hidden border-l border-border p-5 lg:block"
      >
        <DocsToc :links="tocLinks" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { TocLink } from '@nuxt/content';
import type { DocsPageBase } from 'shadcn-docs-nuxt';

/**
 * A docs page drawn with the real sidebar, header and TOC components, for
 * the landing page. The slot is the page body; `path` picks the sidebar
 * section, breadcrumb and title from the live navigation.
 */
const props = defineProps<{
  /** Page to imitate, without a locale prefix. */
  path: string;
  description?: string;
  toc?: { id: string; text: string; depth?: number }[];
}>();

const navigation = useNavigationTree();

// The tree already belongs to the current locale, so match on the path
// without its locale prefix (`/zh-cn/getting-started` ends with `/getting-started`).
function endsWithPath(itemPath: string, path: string) {
  const full = normalizePath(itemPath);
  return full === path || full.endsWith(path);
}

const target = computed(() => normalizePath(props.path));
const section = computed(() => navigation.value?.find(item => endsWithPath(item.path, `/${target.value.split('/')[1] ?? ''}`)));
const current = computed(() => flattenNavigation(section.value?.children).find(item => endsWithPath(item.path, target.value)));

const sidebar = computed(() => section.value?.children ?? []);
const pagePath = computed(() => current.value?.path ?? target.value);

const page = computed(() => ({
  path: pagePath.value,
  title: current.value?.title ?? '',
  description: props.description,
}) as DocsPageBase);

const tocLinks = computed<TocLink[]>(() => (props.toc ?? []).map(link => ({ id: link.id, text: link.text, depth: link.depth ?? 2 })));

const columns = computed(() => {
  if (sidebar.value.length && tocLinks.value.length) {
    return 'md:grid-cols-[14rem_minmax(0,1fr)] lg:grid-cols-[14rem_minmax(0,1fr)_13rem]';
  }
  if (sidebar.value.length) {
    return 'md:grid-cols-[14rem_minmax(0,1fr)]';
  }
  return tocLinks.value.length ? 'lg:grid-cols-[minmax(0,1fr)_13rem]' : '';
});

provide(DOCS_NAVIGATION_ACTIVE_PATH, pagePath);
</script>
