<template>
  <li
    data-slot="docs-navigation-item"
    :data-group="(isFolder && folderStyle === 'group') || undefined"
    class="min-w-0 not-data-group:[[data-group]+&]:mt-4 [&:first-child>div:first-child]:pt-0"
  >
    <!-- Group: a static heading with the children listed flat underneath. -->
    <template v-if="isFolder && folderStyle === 'group'">
      <div
        class="flex items-center gap-2 px-2 pb-1.5 text-xs font-medium text-muted-foreground"
        :class="level === 0 ? 'pt-4' : 'pt-3'"
      >
        <DocsNavigationLabel
          :item="item"
          hide-icon
        />
      </div>
      <DocsNavigationList
        :items="item.children!"
        :level="level + 1"
      />
    </template>

    <!-- Default (chevron at the end) and tree (chevron at the start) folders collapse. -->
    <UiCollapsible
      v-else-if="isFolder"
      v-model:open="open"
    >
      <UiCollapsibleTrigger
        :class="cn(rowClass, 'w-full cursor-pointer text-left hover:bg-accent hover:text-accent-foreground', containsActive && !open && 'bg-accent text-accent-foreground')"
      >
        <Icon
          v-if="folderStyle === 'tree'"
          name="lucide:chevron-right"
          class="size-3.5 shrink-0 transition-transform duration-200"
          :class="open && 'rotate-90'"
        />
        <DocsNavigationLabel :item="item" />
        <Icon
          v-if="folderStyle !== 'tree'"
          name="lucide:chevron-right"
          class="ml-auto size-3.5 shrink-0 transition-transform duration-200"
          :class="open && 'rotate-90'"
        />
      </UiCollapsibleTrigger>
      <UiCollapsibleContent class="overflow-hidden data-[state=closed]:animate-collapsible-up data-[state=open]:animate-collapsible-down">
        <div
          class="mt-0.5 border-l"
          :class="folderStyle === 'tree' ? 'ml-[0.9rem] pl-2' : 'ml-3.5 pl-2.5'"
        >
          <DocsNavigationList
            :items="item.children!"
            :level="level + 1"
          />
        </div>
      </UiCollapsibleContent>
    </UiCollapsible>

    <!-- Page -->
    <AppLink
      v-else
      :to="item.path"
      prefetch-on="interaction"
      :data-active="isActive || undefined"
      :aria-current="isCurrentRoute ? 'page' : undefined"
      :class="cn(rowClass, isActive
        ? 'bg-accent text-accent-foreground'
        : 'hover:bg-accent hover:text-accent-foreground')"
    >
      <DocsNavigationLabel :item="item" />
    </AppLink>
  </li>
</template>

<script setup lang="ts">
import type { ContentNavigationItem } from '@nuxt/content';
import type { MaybeRefOrGetter } from 'vue';
import { cn } from '../../lib/utils';
import { DOCS_NAVIGATION_ACTIVE_PATH, navigationContains, normalizePath } from '../../utils/navigation';

const props = defineProps<{
  item: ContentNavigationItem;
  level: number;
}>();

const route = useRoute();
const appConfig = useAppConfig();

type FolderStyle = 'default' | 'tree' | 'group';

const isFolder = computed(() => !!props.item.children?.length);
const collapsedMap = isFolder.value ? useCollapsedMap() : undefined;
// Previews (such as the landing page showcase) can mark a page other than
// the current route as active.
const activePathOverride = inject<MaybeRefOrGetter<string | undefined> | undefined>(DOCS_NAVIGATION_ACTIVE_PATH, undefined);
const activePath = computed(() => toValue(activePathOverride) ?? route.path);
const isActive = computed(() => normalizePath(props.item.path) === normalizePath(activePath.value));
// `aria-current` always follows the real route, even in a preview.
const isCurrentRoute = computed(() => normalizePath(props.item.path) === normalizePath(route.path));
const containsActive = computed(() => isFolder.value && navigationContains(props.item, activePath.value));

const folderStyle = computed<FolderStyle>(() => {
  const own = (props.item.sidebar as { style?: FolderStyle } | undefined)?.style;
  return own ?? appConfig.navigation?.folderStyle ?? 'default';
});

/**
 * A folder starts open when it holds the current page, when its own
 * `collapse` says so, or when it sits above `navigation.collapseLevel`
 * and `navigation.collapse` is off. Toggles are remembered per path.
 */
const defaultOpen = computed(() => {
  if (containsActive.value) {
    return true;
  }
  if (typeof props.item.collapse === 'boolean') {
    return !props.item.collapse;
  }
  const navigation = appConfig.navigation;
  return !navigation?.collapse && props.level < (navigation?.collapseLevel ?? 1);
});

const open = computed({
  get: () => collapsedMap?.isOpen(props.item.path) ?? defaultOpen.value,
  set: value => collapsedMap?.setOpen(props.item.path, value),
});

// Expand the trail to the current page after client-side navigation.
if (isFolder.value) {
  watch(containsActive, (value) => {
    if (value && !open.value) {
      open.value = true;
    }
  });
}

const rowClass = computed(() => cn(
  'flex w-full min-w-0 items-center gap-2 rounded-md px-2 text-[0.8rem] font-medium text-foreground outline-none transition-colors focus-visible:ring-3 focus-visible:ring-ring/50',
  props.item.navTruncate === false ? 'min-h-8 py-1.5' : 'h-8',
));
</script>
