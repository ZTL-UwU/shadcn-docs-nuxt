<template>
  <div
    v-if="editUrl"
    data-slot="docs-edit-links"
    class="flex items-center gap-4"
  >
    <UiSeparator class="flex-1" />
    <div class="flex shrink-0 flex-wrap items-center justify-center gap-x-2 gap-y-1 text-[0.8rem] text-muted-foreground">
      <a
        :href="editUrl"
        target="_blank"
        rel="noopener"
        class="flex items-center gap-1.5 transition-colors hover:text-foreground"
      >
        <Icon
          name="lucide:pen"
          class="size-3.5"
        />
        {{ t('docs.edit') }}
      </a>
      <template v-if="reportUrl">
        <span>{{ t('common.or') }}</span>
        <a
          :href="reportUrl"
          target="_blank"
          rel="noopener"
          class="flex items-center gap-1.5 transition-colors hover:text-foreground"
        >
          <Icon
            name="lucide:circle-alert"
            class="size-3.5"
          />
          {{ t('docs.report') }}
        </a>
      </template>
    </div>
    <UiSeparator class="flex-1" />
  </div>
</template>

<script setup lang="ts">
import type { DocsPageBase } from '../../types';
import { joinURL } from 'ufo';

const props = defineProps<{
  page: Pick<DocsPageBase, 'stem' | 'extension'>;
}>();

const appConfig = useAppConfig();
const { t, isEnabled, locale, locales } = useShadcnDocsI18n();

const github = computed(() => appConfig.github || undefined);

/**
 * Content v3 builds `stem` from the collection prefix, so a prefixed locale's
 * stem starts with its code (`zh-cn/...`) while the unprefixed default locale's
 * stem drops its folder entirely. Rebuild the path inside `content/` from the
 * locale's real folder in both cases.
 */
const contentPath = computed(() => {
  const stem = props.page.stem;
  if (!isEnabled.value) {
    return stem;
  }
  const entry = locales.find(item => item.code === locale.value);
  const folder = entry?.contentDir || locale.value;
  const relative = stem.startsWith(`${locale.value}/`) ? stem.slice(locale.value.length + 1) : stem;
  return joinURL(folder, relative);
});

const editUrl = computed(() => {
  if (!github.value?.url || !props.page.stem) {
    return undefined;
  }
  return joinURL(
    github.value.url,
    'edit',
    github.value.branch || 'main',
    github.value.rootDir || '',
    'content',
    `${contentPath.value}.${props.page.extension}`,
  );
});

const reportUrl = computed(() => github.value?.url ? joinURL(github.value.url, 'issues/new/choose') : undefined);
</script>
