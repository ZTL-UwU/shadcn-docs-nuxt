<template>
  <nav
    v-if="newer || older"
    :aria-label="t('docs.surround')"
    class="grid grid-cols-1 gap-4 sm:grid-cols-2"
    data-slot="blog-surround"
  >
    <NuxtLink
      v-if="newer"
      :to="newer.path"
      class="group/link flex flex-col gap-1 rounded-lg border border-border p-4 transition-colors hover:bg-muted/50"
    >
      <span class="inline-flex items-center gap-1 text-xs text-muted-foreground">
        <Icon
          name="lucide:arrow-left"
          class="size-3.5 transition-transform group-hover/link:-translate-x-0.5"
        />
        {{ t('blog.previous') }}
      </span>
      <span class="text-sm font-medium text-foreground">{{ newer.title }}</span>
    </NuxtLink>
    <div
      v-else
      class="max-sm:hidden"
    />

    <NuxtLink
      v-if="older"
      :to="older.path"
      class="group/link flex flex-col gap-1 rounded-lg border border-border p-4 transition-colors hover:bg-muted/50 sm:items-end sm:text-right"
    >
      <span class="inline-flex items-center gap-1 text-xs text-muted-foreground">
        {{ t('blog.next') }}
        <Icon
          name="lucide:arrow-right"
          class="size-3.5 transition-transform group-hover/link:translate-x-0.5"
        />
      </span>
      <span class="text-sm font-medium text-foreground">{{ older.title }}</span>
    </NuxtLink>
  </nav>
</template>

<script setup lang="ts">
import type { ContentNavigationItem } from '@nuxt/content';

const props = defineProps<{
  /** `[newer, older]`, as returned by `queryCollectionItemSurroundings` sorted by date (newest first). */
  surround?: (ContentNavigationItem | null)[] | null;
}>();

const { t } = useShadcnDocsI18n();

const newer = computed(() => props.surround?.[0] ?? null);
const older = computed(() => props.surround?.[1] ?? null);
</script>
