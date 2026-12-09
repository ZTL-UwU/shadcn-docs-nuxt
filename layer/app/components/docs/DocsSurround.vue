<template>
  <nav
    v-if="prev || next"
    data-slot="docs-surround"
    :aria-label="t('docs.surround')"
    class="grid gap-4 sm:grid-cols-2"
  >
    <AppLink
      v-if="prev"
      :to="prev.path"
      rel="prev"
      class="group/surround flex flex-col gap-1 rounded-xl border p-4 text-sm transition-colors outline-none hover:bg-muted/50 focus-visible:ring-3 focus-visible:ring-ring/50"
    >
      <span class="flex items-center gap-1.5 text-xs text-muted-foreground">
        <Icon
          name="lucide:arrow-left"
          class="size-3.5 transition-transform group-hover/surround:-translate-x-0.5"
        />
        {{ t('docs.prev') }}
      </span>
      <span class="font-medium text-foreground">{{ prev.title }}</span>
      <span
        v-if="prev.description"
        class="line-clamp-2 text-muted-foreground"
      >{{ prev.description }}</span>
    </AppLink>
    <span
      v-else
      class="hidden sm:block"
    />

    <AppLink
      v-if="next"
      :to="next.path"
      rel="next"
      class="group/surround flex flex-col gap-1 rounded-xl border p-4 text-sm transition-colors outline-none hover:bg-muted/50 focus-visible:ring-3 focus-visible:ring-ring/50 sm:items-end sm:text-right"
    >
      <span class="flex items-center gap-1.5 text-xs text-muted-foreground">
        {{ t('docs.next') }}
        <Icon
          name="lucide:arrow-right"
          class="size-3.5 transition-transform group-hover/surround:translate-x-0.5"
        />
      </span>
      <span class="font-medium text-foreground">{{ next.title }}</span>
      <span
        v-if="next.description"
        class="line-clamp-2 text-muted-foreground"
      >{{ next.description }}</span>
    </AppLink>
  </nav>
</template>

<script setup lang="ts">
import type { ContentNavigationItem } from '@nuxt/content';

const props = defineProps<{
  surround?: Array<ContentNavigationItem | null> | null;
}>();

const { t } = useShadcnDocsI18n();

const prev = computed(() => props.surround?.[0] ?? undefined);
const next = computed(() => props.surround?.[1] ?? undefined);
</script>
