/**
 * Open/closed state of sidebar folders, keyed by folder path.
 *
 * Lives in `useState` so it survives client navigation, remounts of the
 * mobile sheet and the lazy aside, and is serialized into the SSR payload
 * (a plain object, not a `Map`), which keeps server and client markup equal.
 */
export function useCollapsedMap() {
  const state = useState<Record<string, boolean>>('shadcn-docs:nav-open', () => ({}));

  function isOpen(path: string): boolean | undefined {
    return state.value[path];
  }

  function setOpen(path: string, open: boolean) {
    state.value = { ...state.value, [path]: open };
  }

  return {
    state,
    isOpen,
    setOpen,
  };
}
