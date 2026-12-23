<template>
  <UiTabs
    :model-value="active"
    data-slot="prose-tabs"
    :data-variant="variant"
    :class="cn(
      'my-6',
      variant === 'card' ? 'gap-0 overflow-hidden rounded-xl border border-border' : 'gap-3',
      props.class,
    )"
    @update:model-value="select(String($event))"
  >
    <LazyDocsTabsCombobox
      v-if="variant === 'combobox'"
      :items="items"
      :active="active"
      :active-item="activeItem"
      :disable-search="disableSearch"
      :search-placeholder="searchPlaceholder"
      :search-empty="searchEmpty"
      @select="select"
    />

    <div
      v-else
      :class="variant === 'card' ? 'border-b border-border bg-muted/40 p-1.5' : ''"
    >
      <UiTabsList
        loop
        :variant="variant === 'line' ? 'line' : 'default'"
        :class="cn(
          'max-w-full justify-start overflow-x-auto overflow-y-hidden [scrollbar-width:none]',
          variant === 'card' && 'h-auto! gap-1 rounded-none bg-transparent p-0',
        )"
      >
        <UiTabsTrigger
          v-for="item in items"
          :key="item.value"
          :value="item.value"
          :class="cn('flex-none px-2.5', variant === 'line' && 'group-data-horizontal/tabs:after:bottom-[-3px]', variant === 'card' && 'h-7! px-2 data-active:border-border data-active:shadow-none!')"
        >
          <Icon
            v-if="item.icon"
            :name="item.icon"
            class="size-4"
            aria-hidden="true"
          />
          {{ item.label }}
        </UiTabsTrigger>
      </UiTabsList>
    </div>

    <UiTabsContent
      v-for="item in items"
      :key="item.value"
      :value="item.value"
      :class="panelClass(item)"
      v-bind="variant === 'combobox' ? { 'role': 'group', 'aria-label': item.label, 'aria-labelledby': undefined } : {}"
    >
      <component :is="renderSlotItem(item, { embedCode: false })" />
    </UiTabsContent>
  </UiTabs>
</template>

<script setup lang="ts">
import type { HTMLAttributes } from 'vue';
import type { MdcSlotItem } from '../../utils/mdcSlots';
import { cn } from '../../lib/utils';
import { getVNodeTag, renderSlotItem, warnDeprecated } from '../../utils/mdcSlots';

const props = withDefaults(defineProps<{
  /** Index or label of the tab opened first. */
  defaultValue?: string;
  /** Tabs with the same `sync` key switch together and remember the choice. */
  sync?: string;
  /** Element id to scroll to when a tab is selected. */
  hash?: string;
  variant?: 'separate' | 'card' | 'line' | 'combobox';
  /** Pad the panel of the `separate` and `card` variants. */
  padded?: boolean;
  disableSearch?: boolean;
  searchPlaceholder?: string;
  searchEmpty?: string;
  class?: HTMLAttributes['class'];
}>(), {
  variant: 'separate',
  padded: true,
});

const slotItems = useSlotItems();
const items = computed(() => {
  const list = slotItems.value;
  if (list.some(item => !item.isCode && 'label' in item.props && !isTabsItem(item))) {
    warnDeprecated('tabs-div-label', '`::div{label}` inside `::tabs` is deprecated. Use `::tabs-item{label icon}` instead.');
  }
  return list;
});

function isTabsItem(item: MdcSlotItem) {
  const tag = getVNodeTag(item.vnode);
  return tag === 'tabs-item' || tag === 'TabsItem';
}

const variant = computed(() => props.variant);
const { active, activeItem } = useTabSelection(items, {
  defaultValue: () => props.defaultValue,
  sync: () => props.sync,
});

function select(value: string) {
  active.value = value;
  if (props.hash) {
    nextTick(() => document.getElementById(props.hash!)?.scrollIntoView({ block: 'start' }));
  }
}

function panelClass(item: MdcSlotItem) {
  const flow = 'wrap-break-word [&>*:first-child]:mt-0! [&>*:last-child]:mb-0!';
  if (item.isCode) {
    return cn(flow, variant.value === 'card' && '[&>[data-slot=code-block]]:rounded-none [&>[data-slot=code-block]]:border-0');
  }
  if (variant.value === 'card') {
    return cn(flow, props.padded && 'p-4');
  }
  if (variant.value === 'separate') {
    return cn(flow, 'rounded-xl border border-border', props.padded && 'p-4');
  }
  return flow;
}
</script>
