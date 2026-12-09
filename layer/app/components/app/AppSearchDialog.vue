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
              v-if="matchedThemeCommands.length"
              :heading="t('search.theme')"
            >
              <UiCommandItem
                v-for="command in matchedThemeCommands"
                :key="command.id"
                :value="command.id"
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
              </UiCommandItem>
            </UiCommandGroup>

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
              v-if="!pending && !results.length && !matchedThemeCommands.length"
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
import type { SearchHitGroup } from '../../composables/useSearchIndex';
import type { ThemeColor } from '../../types';
import { refDebounced } from '@vueuse/core';
import { upperFirst } from 'scule';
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

const route = useRoute();
const colorMode = useColorMode();
const { forced: forcedColorMode } = useShadcnDocsColorMode();
const { themes, theme, customizable, setTheme } = useThemes();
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
          'theme',
          'mode',
          themeLabel,
          searchThemeLabel,
          modeLabel,
          ...(mode.value === 'system' ? ['auto'] : []),
        ],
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
        ],
        active: theme.value === preset.name,
        onSelect: () => selectThemeColor(preset.name),
      });
    }
  }

  return items;
});

const matchedThemeCommands = computed(() => {
  const tokens = query.value.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);
  if (!tokens.length) {
    return [];
  }
  return themeCommands.value.filter((command) => {
    const haystack = command.keywords.map(keyword => keyword.toLocaleLowerCase());
    return tokens.every(token => haystack.some(keyword => keyword.includes(token)));
  });
});

const results = shallowRef<SearchHitGroup[]>([]);
const searching = ref(false);
const debouncedQuery = refDebounced(query, 80);
const pending = computed(() => searching.value || status.value === 'loading');
const resultsKey = computed(() => {
  if (!query.value.trim()) {
    return 'navigation';
  }
  const commandPart = matchedThemeCommands.value.map(command => command.id).join(',');
  const resultPart = results.value.map(group => group.hits.map(hit => hit.id).join(',')).join('|');
  return `${commandPart}::${resultPart}`;
});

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

function selectThemeColor(value: ThemeColor) {
  setTheme(value);
  open.value = false;
}

watch(() => route.fullPath, () => {
  open.value = false;
});
</script>
