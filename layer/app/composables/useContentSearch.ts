/**
 * Shared open state and query of the documentation search dialog (`AppSearch`).
 * Kept separate from `useSearchIndex` so search-engine helpers only load when
 * the dialog opens.
 */
export function useContentSearch() {
  const open = useState<boolean>('shadcn-docs:search-open', () => false);
  const query = useState<string>('shadcn-docs:search-query', () => '');

  function setOpen(value: boolean) {
    open.value = value;
  }

  function toggle() {
    open.value = !open.value;
  }

  return {
    open,
    query,
    setOpen,
    toggle,
  };
}
