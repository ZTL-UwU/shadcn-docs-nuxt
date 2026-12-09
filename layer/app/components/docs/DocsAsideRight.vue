<template>
  <!-- Placeholder TOC: P2A replaces DocsAsideRight with DocsToc (scrollspy) + DocsAsideRightBottom -->
  <div
    v-if="links.length"
    class="space-y-2 text-sm"
    data-slot="docs-aside-right"
  >
    <p class="text-xs font-medium text-foreground">
      {{ appConfig.toc?.title || t('docs.toc') }}
    </p>
    <ul class="space-y-1.5 border-l border-border pl-3 text-xs text-muted-foreground">
      <li
        v-for="link in links"
        :key="link.id"
      >
        <a
          :href="`#${link.id}`"
          class="block transition-colors hover:text-foreground"
        >
          {{ link.text }}
        </a>
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
import type { DocsPageBase } from '../../types';

const props = defineProps<{
  page?: DocsPageBase | null;
}>();

const appConfig = useAppConfig();
const { t } = useShadcnDocsI18n();
const links = computed(() => props.page?.body?.toc?.links ?? []);
</script>
