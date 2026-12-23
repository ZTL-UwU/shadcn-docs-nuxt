<template>
  <nav
    v-if="prev || next"
    data-slot="docs-surround"
    :aria-label="t('docs.surround')"
    class="flex items-center gap-2"
  >
    <AppLink
      v-if="prev"
      :to="prev.path"
      rel="prev"
      :aria-label="`${t('docs.prev')}: ${prev.title}`"
      :class="buttonVariants({ variant: 'secondary' })"
      class="max-w-[calc(50%-0.25rem)]"
    >
      <Icon
        name="lucide:arrow-left"
        class="shrink-0"
        data-icon="inline-start"
      />
      <span class="truncate">{{ prev.title }}</span>
    </AppLink>

    <AppLink
      v-if="next"
      :to="next.path"
      rel="next"
      :aria-label="`${t('docs.next')}: ${next.title}`"
      :class="buttonVariants({ variant: 'secondary' })"
      class="ml-auto max-w-[calc(50%-0.25rem)]"
    >
      <span class="truncate">{{ next.title }}</span>
      <Icon
        name="lucide:arrow-right"
        class="shrink-0"
        data-icon="inline-end"
      />
    </AppLink>
  </nav>
</template>

<script setup lang="ts">
import type { ContentNavigationItem } from '@nuxt/content';
import { buttonVariants } from '#shadcn-docs/components/ui/button';

const props = defineProps<{
  surround?: Array<ContentNavigationItem | null> | null;
}>();

const { t } = useShadcnDocsI18n();

const prev = computed(() => props.surround?.[0] ?? undefined);
const next = computed(() => props.surround?.[1] ?? undefined);
</script>
