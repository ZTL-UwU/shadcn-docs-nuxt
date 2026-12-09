<template>
  <aside
    data-slot="docs-aside-right"
    class="sticky top-(--docs-offset) hidden h-[calc(100svh-var(--docs-offset))] w-48 shrink-0 lg:block xl:w-56"
  >
    <div class="no-scrollbar flex h-full flex-col gap-6 overflow-y-auto overscroll-contain py-6 lg:py-8">
      <DocsToc
        v-if="links.length"
        :links="links"
      />
      <DocsAsideRightBottom :separated="links.length > 0" />
      <div class="flex-1" />
      <DocsCarbonAds />
    </div>
  </aside>
</template>

<script setup lang="ts">
import type { TocLink } from '@nuxt/content';

defineProps<{
  links: TocLink[];
}>();
</script>
