const STORAGE_KEY = 'shadcn-docs:nav-open';

function readSaved(): Record<string, boolean> {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}') as Record<string, unknown>;
    return Object.fromEntries(Object.entries(saved).filter((entry): entry is [string, boolean] => typeof entry[1] === 'boolean'));
  } catch {
    return {};
  }
}

/**
 * Open/closed state of sidebar folders, keyed by folder path.
 *
 * Lives in `useState` so it survives client navigation and remounts of the
 * mobile sheet and the lazy aside. Toggles are also saved to `localStorage`
 * and restored once the app has mounted, after hydration, so the server and
 * the first client render still agree.
 */
export function useCollapsedMap() {
  const state = useState<Record<string, boolean>>('shadcn-docs:nav-open', () => ({}));

  if (import.meta.client) {
    const restored = useState('shadcn-docs:nav-open-restored', () => false);
    if (!restored.value) {
      restored.value = true;
      onNuxtReady(() => {
        state.value = { ...readSaved(), ...state.value };
      });
    }
  }

  function isOpen(path: string): boolean | undefined {
    return state.value[path];
  }

  function setOpen(path: string, open: boolean) {
    state.value = { ...state.value, [path]: open };
    if (import.meta.client) {
      try {
        // A folder can open before the saved state is restored, so never drop saved entries.
        localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...readSaved(), ...state.value }));
      } catch {}
    }
  }

  return { isOpen, setOpen };
}
