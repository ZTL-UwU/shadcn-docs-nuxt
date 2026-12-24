/**
 * Shared open state, warmup state and query of the documentation search dialog (`AppSearch`).
 * Kept separate from `useSearchIndex` so search-engine helpers only load on intent or open.
 */
export function useContentSearch() {
  const open = useState<boolean>('shadcn-docs:search-open', () => false);
  const query = useState<string>('shadcn-docs:search-query', () => '');
  const warmed = useState<boolean>('shadcn-docs:search-warmed', () => false);

  function setOpen(value: boolean) {
    open.value = value;
  }

  function toggle() {
    open.value = !open.value;
  }

  function warmUp() {
    if (warmed.value || open.value) {
      return;
    }
    if (import.meta.client && (navigator as { connection?: { saveData?: boolean } }).connection?.saveData) {
      return;
    }
    warmed.value = true;
  }

  return {
    open,
    query,
    warmed,
    setOpen,
    toggle,
    warmUp,
  };
}
