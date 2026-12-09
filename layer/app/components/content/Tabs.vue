<template>
  <UiTabs
    v-model="active"
    data-slot="prose-tabs"
    :data-variant="variant"
    :class="cn(
      'my-6',
      variant === 'card' ? 'gap-0 overflow-hidden rounded-xl border border-border' : 'gap-3',
      props.class,
    )"
  >
    <UiPopover
      v-if="variant === 'combobox'"
      v-model:open="comboboxOpen"
    >
      <UiPopoverTrigger as-child>
        <UiButton
          variant="outline"
          role="combobox"
          :aria-expanded="comboboxOpen"
          class="w-60 max-w-full justify-between font-normal"
        >
          <span class="flex min-w-0 items-center gap-2">
            <Icon
              v-if="activeItem?.icon"
              :name="activeItem.icon"
              class="size-4"
            />
            <span class="truncate">{{ activeItem?.label }}</span>
          </span>
          <Icon
            name="lucide:chevrons-up-down"
            class="size-4 opacity-50"
          />
        </UiButton>
      </UiPopoverTrigger>
      <UiPopoverContent
        align="start"
        class="w-60 p-0"
      >
        <UiCommand>
          <UiCommandInput
            v-if="!disableSearch"
            :placeholder="searchPlaceholder || t('prose.tabs.searchPlaceholder')"
          />
          <UiCommandList>
            <UiCommandEmpty>{{ searchEmpty || t('prose.tabs.empty') }}</UiCommandEmpty>
            <UiCommandGroup>
              <UiCommandItem
                v-for="item in items"
                :key="item.value"
                :value="item.label"
                @select="selectFromCombobox(item.value)"
              >
                <Icon
                  v-if="item.icon"
                  :name="item.icon"
                  class="size-4"
                />
                {{ item.label }}
                <Icon
                  name="lucide:check"
                  class="ml-auto size-4"
                  :class="item.value === active ? 'opacity-100' : 'opacity-0'"
                />
              </UiCommandItem>
            </UiCommandGroup>
          </UiCommandList>
        </UiCommand>
      </UiPopoverContent>
    </UiPopover>

    <div
      v-else
      :class="variant === 'card' ? 'border-b border-border bg-muted/40 px-2' : ''"
    >
      <UiTabsList
        :variant="variant === 'line' || variant === 'card' ? 'line' : 'default'"
        :class="cn(
          'max-w-full justify-start overflow-x-auto [scrollbar-width:none]',
          variant === 'card' && 'h-10! gap-0 p-0',
        )"
      >
        <UiTabsTrigger
          v-for="item in items"
          :key="item.value"
          :value="item.value"
          :class="cn('flex-none px-2.5', variant === 'card' && 'h-full! rounded-none group-data-horizontal/tabs:after:bottom-0')"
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
    >
      <component :is="renderSlotItem(item, { embedCode: false })" />
    </UiTabsContent>
  </UiTabs>
</template>

<script setup lang="ts">
import type { HTMLAttributes } from 'vue';
import type { MdcSlotItem } from '../../utils/mdcSlots';
import { cn } from '../../lib/utils';
import { extractSlotItems, getVNodeTag, renderSlotItem, useSyncedTab, warnDeprecated } from '../../utils/mdcSlots';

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

const slots = useSlots();
const { t } = useShadcnDocsI18n();

const renderCount = ref(0);
onBeforeUpdate(() => renderCount.value++);
const items = computed(() => {
  void renderCount.value;
  const list = extractSlotItems(slots.default);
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
const synced = useSyncedTab(() => props.sync);
const selected = ref<string>();
const comboboxOpen = ref(false);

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
    if (props.hash && import.meta.client) {
      nextTick(() => document.getElementById(props.hash!)?.scrollIntoView({ block: 'start' }));
    }
  },
});

const activeItem = computed(() => items.value.find(item => item.value === active.value));

function selectFromCombobox(value: string) {
  active.value = value;
  comboboxOpen.value = false;
}

function panelClass(item: MdcSlotItem) {
  const flow = '[&>*:first-child]:mt-0! [&>*:last-child]:mb-0!';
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
