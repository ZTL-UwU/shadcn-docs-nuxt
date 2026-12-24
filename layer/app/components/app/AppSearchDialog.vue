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

      <ListboxRoot
        data-slot="command"
        model-value=""
        :highlight-on-hover="true"
        class="flex size-full min-h-0 flex-1 flex-col overflow-hidden rounded-none! bg-transparent p-1 text-popover-foreground"
      >
        <AppSearchInput
          v-model="query"
          :placeholder="t('search.inputPlaceholder')"
          :loading="pending"
          :results-key="resultsKey"
        />

        <ListboxContent
          data-slot="command-list"
          class="no-scrollbar max-h-none min-h-0 flex-1 scroll-py-1 overflow-x-hidden overflow-y-auto px-1 pt-1 pb-2 outline-none"
        >
          <div role="presentation">
            <template v-if="!query.trim()">
              <ListboxGroup
                v-for="group in navigationGroups"
                :key="group.title || 'pages'"
                data-slot="command-group"
                class="overflow-hidden p-1 text-foreground"
              >
                <ListboxGroupLabel
                  data-slot="command-group-heading"
                  class="px-2 py-1.5 text-xs font-medium text-muted-foreground"
                >
                  {{ group.title || t('search.pages') }}
                </ListboxGroupLabel>
                <ListboxItem
                  v-for="item in group.items"
                  :key="item.path"
                  data-slot="command-item"
                  :value="item.path"
                  :class="ITEM_CLASS"
                  @select="go(item.path)"
                >
                  <AppIcon
                    :name="typeof item.icon === 'string' ? item.icon : 'lucide:file-text'"
                    class="text-muted-foreground"
                  />
                  <span class="truncate">{{ item.title }}</span>
                </ListboxItem>
              </ListboxGroup>

              <ListboxGroup
                v-if="!forcedColorMode"
                data-slot="command-group"
                class="overflow-hidden p-1 text-foreground"
              >
                <ListboxGroupLabel
                  data-slot="command-group-heading"
                  class="px-2 py-1.5 text-xs font-medium text-muted-foreground"
                >
                  {{ t('search.theme') }}
                </ListboxGroupLabel>
                <ListboxItem
                  v-for="mode in colorModes"
                  :key="mode.value"
                  data-slot="command-item"
                  :value="`color-mode:${mode.value}`"
                  :data-checked="colorMode.preference === mode.value"
                  :class="ITEM_CLASS"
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
                </ListboxItem>
              </ListboxGroup>
            </template>

            <template v-else>
              <ListboxGroup
                v-if="matchedThemeCommands.length"
                data-slot="command-group"
                class="overflow-hidden p-1 text-foreground"
              >
                <ListboxGroupLabel
                  data-slot="command-group-heading"
                  class="px-2 py-1.5 text-xs font-medium text-muted-foreground"
                >
                  {{ t('search.theme') }}
                </ListboxGroupLabel>
                <ListboxItem
                  v-for="command in matchedThemeCommands"
                  :key="command.id"
                  data-slot="command-item"
                  :value="command.id"
                  :data-checked="command.active"
                  :class="ITEM_CLASS"
                  @select="command.onSelect()"
                >
                  <Icon
                    v-if="command.icon"
                    :name="command.icon"
                    class="text-muted-foreground"
                  />
                  <span
                    v-else-if="command.swatch"
                    class="size-3.5 shrink-0 rounded-full bg-(--swatch-light) dark:bg-(--swatch-dark)"
                    :style="{ '--swatch-light': command.swatch.light, '--swatch-dark': command.swatch.dark }"
                  />
                  <span class="truncate">{{ command.label }}</span>
                  <Icon
                    v-if="command.active"
                    name="lucide:check"
                    class="ml-auto"
                  />
                </ListboxItem>
              </ListboxGroup>

              <ListboxGroup
                v-for="group in results"
                :key="group.id"
                data-slot="command-group"
                class="overflow-hidden p-1 text-foreground"
              >
                <ListboxGroupLabel
                  data-slot="command-group-heading"
                  class="px-2 py-1.5 text-xs font-medium text-muted-foreground"
                >
                  {{ group.title }}
                </ListboxGroupLabel>
                <ListboxItem
                  v-for="hit in group.hits"
                  :key="hit.id"
                  data-slot="command-item"
                  :value="hit.id"
                  :class="ITEM_CLASS"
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
                </ListboxItem>
              </ListboxGroup>

              <p
                v-if="!pending && !results.length && !matchedThemeCommands.length"
                class="py-10 text-center text-sm text-muted-foreground"
              >
                {{ status === 'error' ? t('search.error') : t('search.noResults') }}
              </p>
            </template>
          </div>
        </ListboxContent>
      </ListboxRoot>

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
import type { SearchHitGroup } from '../../composables/useSearchIndex';
import type { ThemeColor } from '../../types';
import { ListboxContent, ListboxGroup, ListboxGroupLabel, ListboxItem, ListboxRoot } from 'reka-ui';
import { upperFirst } from 'scule';
import { invalidateDevSearchCache } from '../../composables/useSearchIndex';
import { groupNavigation } from '../../utils/navigation';

interface ThemeCommand {
  id: string;
  label: string;
  icon?: string;
  swatch?: { light: string; dark: string };
  keywords: string[];
  active: boolean;
  onSelect: () => void;
}

const ITEM_CLASS = 'group/command-item relative flex cursor-default items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-hidden select-none in-data-[slot=dialog-content]:rounded-lg! data-[disabled=true]:pointer-events-none data-[disabled=true]:opacity-50 data-highlighted:bg-muted data-highlighted:text-foreground data-highlighted:*:[svg]:text-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*=size-])]:size-4';
const FTS_DEBOUNCE_MS = 60;

const route = useRoute();
const colorMode = useColorMode();
const { themes, theme, customizable, forcedColorMode, setTheme } = useThemes();
const { t } = useShadcnDocsI18n();
const { open, query, warmed } = useContentSearch();
const navigation = useNavigationTree();
const collection = useDocsCollection();

const navigationGroups = computed(() => groupNavigation(navigation.value));
const pageTitles = computed(() => {
  const map = new Map<string, string>();
  for (const group of navigationGroups.value) {
    for (const item of group.items) {
      map.set(item.path, item.title);
    }
  }
  return map;
});

const { status, useFts, load, searchSync, search } = useSearchIndex(collection, { pageTitles });

const colorModes = computed(() => [
  { value: 'light', label: t('theme.light'), icon: 'lucide:sun' },
  { value: 'dark', label: t('theme.dark'), icon: 'lucide:moon' },
  { value: 'system', label: t('theme.system'), icon: 'lucide:monitor' },
]);

const themeCommands = computed<ThemeCommand[]>(() => {
  const items: ThemeCommand[] = [];
  const themeLabel = t('theme.title');
  const searchThemeLabel = t('search.theme');
  const modeLabel = t('theme.mode');
  const colorLabel = t('theme.color');

  if (!forcedColorMode) {
    for (const mode of colorModes.value) {
      items.push({
        id: `color-mode:${mode.value}`,
        label: mode.label,
        icon: mode.icon,
        keywords: [
          mode.value,
          mode.label,
          // Languages without spaces type both words as one ("深色模式").
          `${mode.label}${modeLabel}`,
          'theme',
          'mode',
          themeLabel,
          searchThemeLabel,
          modeLabel,
          ...(mode.value === 'system' ? ['auto'] : []),
        ].map(keyword => keyword.toLowerCase()),
        active: colorMode.preference === mode.value,
        onSelect: () => setColorMode(mode.value),
      });
    }
  }

  if (customizable.value) {
    for (const preset of themes) {
      items.push({
        id: `theme-color:${preset.name}`,
        label: `${themeLabel}: ${upperFirst(preset.name)}`,
        swatch: preset.swatch,
        keywords: [
          preset.name,
          'theme',
          'color',
          themeLabel,
          searchThemeLabel,
          colorLabel,
        ].map(keyword => keyword.toLowerCase()),
        active: theme.value === preset.name,
        onSelect: () => selectThemeColor(preset.name),
      });
    }
  }

  return items;
});

const matchedThemeCommands = computed(() => {
  const tokens = query.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
  if (!tokens.length) {
    return [];
  }
  return themeCommands.value.filter(command =>
    tokens.every(token => command.keywords.some(keyword => keyword.includes(token))),
  );
});

const results = shallowRef<SearchHitGroup[]>([]);
const searching = ref(false);
const resultsVersion = ref(0);
const pending = computed(() => searching.value || status.value === 'loading');
const resultsKey = computed(() => `${resultsVersion.value}:${matchedThemeCommands.value.length}`);

let searchRun = 0;
let debounceTimer: ReturnType<typeof setTimeout> | undefined;

function cancelPendingSearch() {
  if (debounceTimer !== undefined) {
    clearTimeout(debounceTimer);
    debounceTimer = undefined;
  }
}

function runSearch(value: string) {
  cancelPendingSearch();
  const run = ++searchRun;
  const term = value.trim();

  if (!term) {
    searching.value = false;
    if (results.value.length) {
      results.value = [];
    }
    resultsVersion.value++;
    return;
  }

  // MiniSearch resolves synchronously in sub-millisecond time once loaded,
  // avoiding debounce lag or empty-state flashes.
  const immediate = searchSync(term);
  if (immediate !== null) {
    searching.value = false;
    results.value = immediate;
    resultsVersion.value++;
    return;
  }

  // Initial index load and SQLite FTS5 queries run asynchronously.
  searching.value = true;
  const execute = async () => {
    debounceTimer = undefined;
    try {
      const found = await search(term);
      if (run === searchRun) {
        results.value = found;
        resultsVersion.value++;
      }
    } finally {
      if (run === searchRun) {
        searching.value = false;
      }
    }
  };

  if (useFts && status.value === 'ready') {
    debounceTimer = setTimeout(execute, FTS_DEBOUNCE_MS);
  } else {
    execute();
  }
}

watch(query, runSearch);
onScopeDispose(cancelPendingSearch);

// Warm up the lightweight static JSON index on hover/focus; defer FTS5 SQLite WASM until open.
watch([open, warmed], ([isOpen, isWarmed], prev) => {
  const wasOpen = prev?.[0] ?? false;
  if (isOpen) {
    load();
    if (query.value.trim()) {
      runSearch(query.value);
    }
  } else if (wasOpen) {
    cancelPendingSearch();
    invalidateDevSearchCache();
  } else if (isWarmed && !useFts) {
    load();
  }
}, { immediate: true });

watch(collection, () => {
  cancelPendingSearch();
  results.value = [];
  if (open.value) {
    load();
    if (query.value.trim()) {
      runSearch(query.value);
    }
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

function selectThemeColor(value: ThemeColor) {
  setTheme(value);
  open.value = false;
}

watch(() => route.fullPath, () => {
  open.value = false;
});
</script>
