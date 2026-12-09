<template>
  <div
    data-slot="code-tree"
    class="my-6 grid grid-cols-1 overflow-hidden rounded-xl border border-border bg-muted/40 text-sm md:grid-cols-[minmax(10rem,14rem)_minmax(0,1fr)]"
    :style="{ '--code-tree-height': `${height}px` }"
  >
    <div class="flex max-h-56 min-w-0 flex-col border-b border-border md:max-h-(--code-tree-height) md:border-r md:border-b-0">
      <div class="flex h-10 shrink-0 items-center gap-2 border-b border-border px-4 text-[0.8125rem] font-medium">
        <Icon
          name="lucide:folder-tree"
          class="size-4 text-muted-foreground"
          aria-hidden="true"
        />
        <span class="truncate">{{ title || t('code.files') }}</span>
      </div>
      <TreeRoot
        v-slot="{ flattenItems }"
        v-model:expanded="state.expanded.value"
        :model-value="activeEntry"
        :items="state.tree.value"
        :get-key="entry => entry.path"
        :get-children="entry => entry.children"
        class="min-h-0 flex-1 overflow-auto p-2 text-[0.8125rem]"
        :aria-label="title || t('code.files')"
      >
        <TreeItem
          v-for="item in flattenItems"
          :key="item._id"
          v-slot="{ isExpanded }"
          v-bind="item.bind"
          class="flex w-full cursor-pointer items-center gap-1.5 rounded-md px-2 py-1 text-muted-foreground outline-none select-none hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/50 data-selected:bg-muted data-selected:font-medium data-selected:text-foreground"
          :style="{ paddingLeft: `${(item.level - 1) * 0.875 + 0.5}rem` }"
          @select="item.hasChildren ? undefined : state.select(item.value.path)"
        >
          <Icon
            :name="item.hasChildren
              ? (isExpanded ? 'lucide:folder-open' : 'lucide:folder')
              : fileIcon(item.value.path)"
            class="size-4 shrink-0"
            aria-hidden="true"
          />
          <span class="truncate">{{ item.value.name }}</span>
        </TreeItem>
      </TreeRoot>
    </div>

    <div class="flex min-w-0 flex-col md:max-h-(--code-tree-height)">
      <div class="flex h-10 shrink-0 items-center gap-2 border-b border-border pr-1.5 pl-4 text-[0.8125rem]">
        <template v-if="activeItem">
          <Icon
            :name="fileIcon(activeItem.filename ?? activeItem.label)"
            class="size-4 shrink-0"
            aria-hidden="true"
          />
          <span class="min-w-0 flex-1 truncate font-medium">{{ activeItem.filename ?? activeItem.label }}</span>
          <CodeCopy
            v-if="activeItem.isCode"
            :code="activeItem.code"
          />
        </template>
      </div>
      <div class="min-h-0 flex-1 overflow-auto [&>[data-slot=code-block]>[data-slot=code-body]]:overflow-visible">
        <component
          :is="renderSlotItem(activeItem)"
          v-if="activeItem"
          :key="activeItem.value"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { CodeTreeEntry } from '../../composables/useCodeTreeState';
import { TreeItem, TreeRoot } from 'reka-ui';
import { extractSlotItems, renderSlotItem } from '../../utils/mdcSlots';

const props = withDefaults(defineProps<{
  /** Path of the file shown first. */
  defaultValue?: string;
  /** Expand every folder instead of the path to the open file. */
  expandAll?: boolean;
  title?: string;
  /** Height of the explorer and viewer, in pixels. */
  height?: number | string;
}>(), {
  height: 400,
});

const slots = useSlots();
const { t } = useShadcnDocsI18n();
const { getFileIcon } = useFileIcon();

const renderCount = ref(0);
onBeforeUpdate(() => renderCount.value++);
const items = computed(() => {
  void renderCount.value;
  return extractSlotItems(slots.default).filter(item => item.isCode && item.filename);
});

const state = useCodeTreeState(
  () => items.value.map(item => item.filename!),
  { defaultValue: () => props.defaultValue, expandAll: () => props.expandAll },
);

const activeItem = computed(() => items.value.find(item => item.filename === state.active.value));
const activeEntry = computed<CodeTreeEntry | undefined>(() => {
  const path = state.active.value;
  return path ? { name: path.split('/').pop()!, path } : undefined;
});

function fileIcon(path: string) {
  const item = items.value.find(entry => entry.filename === path);
  return item?.icon || getFileIcon(path, item?.language);
}
</script>
