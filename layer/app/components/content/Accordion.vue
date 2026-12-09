<template>
  <UiAccordion
    v-bind="rootProps"
    data-slot="prose-accordion"
    class="my-6 w-full"
  >
    <component
      :is="renderSlotItem(item, { props: { value: itemValue(item) } })"
      v-for="item in items"
      :key="item.value"
    />
  </UiAccordion>
</template>

<script setup lang="ts">
import type { MdcSlotItem } from '../../utils/mdcSlots';
import { extractSlotItems, renderSlotItem } from '../../utils/mdcSlots';

const props = withDefaults(defineProps<{
  type?: 'single' | 'multiple';
  /** Single mode only: allow closing the open item. */
  collapsible?: boolean;
  /** Value(s) open first. Items default to their index (`'0'`, `'1'`…). */
  defaultValue?: string | string[];
}>(), {
  type: 'multiple',
  collapsible: true,
});

const slots = useSlots();
const renderCount = ref(0);
onBeforeUpdate(() => renderCount.value++);
const items = computed(() => {
  void renderCount.value;
  return extractSlotItems(slots.default);
});

function itemValue(item: MdcSlotItem) {
  return typeof item.props.value === 'string' ? item.props.value : item.value;
}

const rootProps = computed(() => {
  const values = props.defaultValue === undefined
    ? []
    : (Array.isArray(props.defaultValue) ? props.defaultValue : [props.defaultValue]).map(String);
  return props.type === 'single'
    ? { type: 'single' as const, collapsible: props.collapsible, defaultValue: values[0] }
    : { type: 'multiple' as const, defaultValue: values };
});
</script>
