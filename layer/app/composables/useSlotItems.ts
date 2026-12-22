import { extractSlotItems } from '../utils/mdcSlots';

/**
 * The default slot's children as items, for MDC containers such as Tabs.
 *
 * Slots are not reactive, so they are read again whenever the parent
 * re-renders. Read the result from render, never directly in setup.
 */
export function useSlotItems() {
  const slots = useSlots();
  const updates = ref(0);
  onBeforeUpdate(() => updates.value++);

  return computed(() => {
    void updates.value;
    return extractSlotItems(slots.default);
  });
}
