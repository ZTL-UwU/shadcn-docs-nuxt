<template>
  <UiDialog v-model:open="open">
    <UiDialogContent
      data-slot="app-search"
      :show-close-button="false"
      class="top-[12vh] flex max-h-[min(36rem,80vh)] translate-y-0 flex-col gap-0 overflow-hidden p-0 sm:max-w-xl"
    >
      <UiDialogHeader class="sr-only">
        <UiDialogTitle>{{ t('search.title') }}</UiDialogTitle>
        <UiDialogDescription>{{ t('search.description') }}</UiDialogDescription>
      </UiDialogHeader>

      <UiCommand class="min-h-0 flex-1 rounded-none! bg-transparent">
        <AppSearchInput
          v-model="query"
          :placeholder="t('search.inputPlaceholder')"
          :loading="pending"
          :results-key="resultsKey"
        />

        <UiCommandList class="max-h-none min-h-0 flex-1 px-1 pt-1 pb-2">
          <template v-if="!query.trim()">
            <UiCommandGroup
              v-for="group in navigationGroups"
              :key="group.title || 'pages'"
              :heading="group.title || t('search.pages')"
            >
              <UiCommandItem
                v-for="item in group.items"
                :key="item.path"
                :value="item.path"
                @select="go(item.path)"
              >
                <Icon
                  :name="typeof item.icon === 'string' ? item.icon : 'lucide:file-text'"
                  class="text-muted-foreground"
                />
                <span class="truncate">{{ item.title }}</span>
              </UiCommandItem>
            </UiCommandGroup>

            <UiCommandGroup
              v-if="!forcedColorMode"
              :heading="t('search.theme')"
            >
              <UiCommandItem
                v-for="mode in colorModes"
                :key="mode.value"
                :value="`color-mode:${mode.value}`"
                @select="setColorMode(mode.value)"
              >
                <Icon
                  :name="mode.icon"
                  class="text-muted-foreground"
                />
                <span>{{ mode.label }}</span>
                <Icon
                  v-if="colorMode.preference === mode.value"
                  name="lucide:check"
                  class="ml-auto"
                />
              </UiCommandItem>
            </UiCommandGroup>
          </template>

          <template v-else>
            <UiCommandGroup
              v-for="group in results"
              :key="group.id"
              :heading="group.title"
            >
              <UiCommandItem
                v-for="hit in group.hits"
                :key="hit.id"
                :value="hit.id"
                class="items-start py-2"
                @select="go(hit.id)"
              >
                <Icon
                  :name="hit.isPage ? 'lucide:file-text' : 'lucide:hash'"
                  class="mt-0.5 text-muted-foreground"
                />
                <span class="flex min-w-0 flex-1 flex-col gap-0.5">
                  <span class="flex min-w-0 items-center gap-1">
                    <template
                      v-for="crumb in hit.trail"
                      :key="crumb"
                    >
                      <span class="shrink-0 text-muted-foreground">{{ crumb }}</span>
                      <Icon
                        name="lucide:chevron-right"
                        class="size-3 shrink-0 text-muted-foreground"
                      />
                    </template>
                    <AppSearchHighlight
                      :parts="hit.title"
                      class="truncate"
                    />
                  </span>
                  <AppSearchHighlight
                    v-if="hit.snippet.length"
                    :parts="hit.snippet"
                    class="line-clamp-2 text-xs text-muted-foreground"
                  />
                </span>
              </UiCommandItem>
            </UiCommandGroup>

            <p
              v-if="!pending && !results.length"
              class="py-10 text-center text-sm text-muted-foreground"
            >
              {{ status === 'error' ? t('search.error') : t('search.noResults') }}
            </p>
          </template>
        </UiCommandList>
      </UiCommand>

      <div class="hidden items-center gap-4 border-t bg-muted/50 px-3 py-2 text-xs text-muted-foreground sm:flex">
        <span class="flex items-center gap-1.5">
          <UiKbdGroup>
            <UiKbd><Icon name="lucide:arrow-up" /></UiKbd>
            <UiKbd><Icon name="lucide:arrow-down" /></UiKbd>
          </UiKbdGroup>
          {{ t('search.navigate') }}
        </span>
        <span class="flex items-center gap-1.5">
          <UiKbd><Icon name="lucide:corner-down-left" /></UiKbd>
          {{ t('search.select') }}
        </span>
        <span class="ml-auto flex items-center gap-1.5">
          <UiKbd>Esc</UiKbd>
          {{ t('search.close') }}
        </span>
      </div>
    </UiDialogContent>
  </UiDialog>
</template>

<script setup lang="ts">
import type { SearchHitGroup } from '../../composables/useContentSearch';
import { refDebounced } from '@vueuse/core';
import { groupNavigation } from '../../utils/navigation';

const route = useRoute();
const colorMode = useColorMode();
const { forced: forcedColorMode } = useShadcnDocsColorMode();
const { t } = useShadcnDocsI18n();
const { open, query } = useContentSearch();
const navigation = useNavigationTree();
const collection = useDocsCollection();
const { status, load, search } = useSearchIndex(collection);

const navigationGroups = computed(() => groupNavigation(navigation.value));

const colorModes = computed(() => [
  { value: 'light', label: t('theme.light'), icon: 'lucide:sun' },
  { value: 'dark', label: t('theme.dark'), icon: 'lucide:moon' },
  { value: 'system', label: t('theme.system'), icon: 'lucide:monitor' },
]);

const results = shallowRef<SearchHitGroup[]>([]);
const searching = ref(false);
const debouncedQuery = refDebounced(query, 80);
const pending = computed(() => searching.value || status.value === 'loading');
const resultsKey = computed(() => query.value.trim()
  ? results.value.map(group => group.hits.map(hit => hit.id).join(',')).join('|')
  : 'navigation');

let searchRun = 0;
watch(debouncedQuery, async (value) => {
  const run = ++searchRun;
  if (!value.trim()) {
    results.value = [];
    return;
  }
  searching.value = true;
  try {
    const found = await search(value);
    if (run === searchRun) {
      results.value = found;
    }
  } finally {
    if (run === searchRun) {
      searching.value = false;
    }
  }
});

// The index is fetched on first open, and again after a locale switch.
watch(open, (value) => {
  if (value) {
    load();
  }
}, { immediate: true });
watch(collection, () => {
  results.value = [];
  if (open.value) {
    load();
  }
});

function go(to: string) {
  open.value = false;
  navigateTo(to);
}

function setColorMode(value: string) {
  colorMode.preference = value;
  open.value = false;
}

watch(() => route.fullPath, () => {
  open.value = false;
});
</script>
