<template>
  <UiTabs
    v-model="active"
    data-slot="code-group"
    class="my-6 gap-0 overflow-hidden rounded-xl border border-border bg-muted/40 text-sm"
  >
    <div class="flex items-center gap-2 border-b border-border pr-1.5">
      <UiTabsList
        variant="line"
        class="h-10! min-w-0 flex-1 justify-start gap-0 overflow-x-auto p-0 px-2 [scrollbar-width:none]"
      >
        <UiTabsTrigger
          v-for="item in items"
          :key="item.value"
          :value="item.value"
          class="h-full! flex-none rounded-none px-2 text-[0.8125rem] group-data-horizontal/tabs:after:bottom-0"
        >
          <Icon
            v-if="itemIcon(item)"
            :name="itemIcon(item)!"
            class="size-3.5"
            aria-hidden="true"
          />
          {{ item.label }}
        </UiTabsTrigger>
      </UiTabsList>
      <CodeCopy
        v-if="activeItem?.isCode"
        :code="activeItem.code"
      />
    </div>
    <UiTabsContent
      v-for="item in items"
      :key="item.value"
      :value="item.value"
      :class="item.isCode || getVNodeTag(item.vnode) === 'code-preview' ? '' : 'p-4'"
    >
      <component :is="renderSlotItem(item)" />
    </UiTabsContent>
  </UiTabs>
</template>

<script setup lang="ts">
import type { MdcSlotItem } from '../../utils/mdcSlots';
import { extractSlotItems, getVNodeTag, renderSlotItem, useSyncedTab } from '../../utils/mdcSlots';

const props = defineProps<{
  /** Index or label of the tab opened first. */
  defaultValue?: string;
  /** Tabs with the same `sync` key switch together and remember the choice. */
  sync?: string;
}>();

const slots = useSlots();
const { getFileIcon } = useFileIcon();

// Slots are not reactive: re-read them on every parent update.
const renderCount = ref(0);
onBeforeUpdate(() => renderCount.value++);
const items = computed(() => {
  void renderCount.value;
  return extractSlotItems(slots.default);
});

const synced = useSyncedTab(() => props.sync);
const selected = ref<string>();

const active = computed<string | undefined>({
  get: () => {
    const list = items.value;
    const syncedItem = props.sync && synced.value ? list.find(item => item.label === synced.value) : undefined;
    if (syncedItem) {
      return syncedItem.value;
    }
    if (selected.value && list.some(item => item.value === selected.value)) {
      return selected.value;
    }
    const fallback = list.find(item => item.value === props.defaultValue || item.label === props.defaultValue);
    return fallback?.value ?? list[0]?.value;
  },
  set: (value) => {
    selected.value = value;
    if (props.sync) {
      synced.value = items.value.find(item => item.value === value)?.label;
    }
  },
});

const activeItem = computed(() => items.value.find(item => item.value === active.value));

function itemIcon(item: MdcSlotItem) {
  return item.icon || (item.isCode ? getFileIcon(item.filename ?? item.label, item.language) : undefined);
}
</script>
