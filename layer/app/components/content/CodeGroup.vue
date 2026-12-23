<template>
  <UiTabs
    v-model="active"
    data-slot="code-group"
    class="my-6 gap-0 overflow-hidden rounded-xl border border-border bg-muted/40 text-sm"
  >
    <div class="flex items-center gap-2 border-b border-border p-1.5">
      <UiTabsList loop class="h-auto! min-w-0 flex-1 justify-start gap-1 overflow-x-auto overflow-y-hidden rounded-none bg-transparent p-0 [scrollbar-width:none]">
        <UiTabsTrigger
          v-for="item in items"
          :key="item.value"
          :value="item.value"
          class="h-7! flex-none px-2 text-[0.8125rem] data-active:border-border data-active:shadow-none!"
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
import { getVNodeTag, renderSlotItem } from '../../utils/mdcSlots';

const props = defineProps<{
  /** Index or label of the tab opened first. */
  defaultValue?: string;
  /** Tabs with the same `sync` key switch together and remember the choice. */
  sync?: string;
}>();

const { getFileIcon } = useFileIcon();

const items = useSlotItems();
const { active, activeItem } = useTabSelection(items, {
  defaultValue: () => props.defaultValue,
  sync: () => props.sync,
});

function itemIcon(item: MdcSlotItem) {
  return item.icon || (item.isCode ? getFileIcon(item.filename ?? item.label, item.language) : undefined);
}
</script>
