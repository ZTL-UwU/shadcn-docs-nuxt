import type { MaybeRefOrGetter } from 'vue';
import type { MdcSlotItem } from '../utils/mdcSlots';

const SYNC_COOKIE = 'shadcn-docs-tabs';

/**
 * The tab label shared by every container with the same `sync` key; always
 * `undefined` without a key. State lives in `useState` (SSR-consistent) and
 * persists in a cookie, so a server render already shows the stored tab. Static
 * builds have no request cookie; the stored value is then applied after mount.
 */
function useSyncedLabel(sync: MaybeRefOrGetter<string | undefined>) {
  const cookie = useCookie<Record<string, string> | null>(SYNC_COOKIE, {
    maxAge: 60 * 60 * 24 * 365,
    sameSite: 'lax',
  });
  const state = useState<Record<string, string>>(SYNC_COOKIE, () => ({ ...cookie.value }));

  onMounted(() => {
    const key = toValue(sync);
    const stored = key ? cookie.value?.[key] : undefined;
    if (key && stored && state.value[key] !== stored) {
      state.value = { ...state.value, [key]: stored };
    }
  });

  return computed<string | undefined>({
    get: () => {
      const key = toValue(sync);
      return key ? state.value[key] : undefined;
    },
    set: (label) => {
      const key = toValue(sync);
      if (key && label !== undefined) {
        state.value = { ...state.value, [key]: label };
        cookie.value = { ...cookie.value, [key]: label };
      }
    },
  });
}

/**
 * The open tab of a container: the synced choice, then the reader's own, then
 * `defaultValue` (an index or a label), then the first tab.
 */
export function useTabSelection(
  items: MaybeRefOrGetter<MdcSlotItem[]>,
  options: {
    defaultValue: MaybeRefOrGetter<string | undefined>;
    sync: MaybeRefOrGetter<string | undefined>;
  },
) {
  const syncedLabel = useSyncedLabel(options.sync);
  const selected = ref<string>();

  const activeItem = computed(() => {
    const list = toValue(items);
    const defaultValue = toValue(options.defaultValue);
    return list.find(item => item.label === syncedLabel.value)
      ?? list.find(item => item.value === selected.value)
      ?? list.find(item => item.value === defaultValue || item.label === defaultValue)
      ?? list[0];
  });

  const active = computed<string | undefined>({
    get: () => activeItem.value?.value,
    set: (value) => {
      selected.value = value;
      syncedLabel.value = toValue(items).find(item => item.value === value)?.label;
    },
  });

  return { active, activeItem };
}
