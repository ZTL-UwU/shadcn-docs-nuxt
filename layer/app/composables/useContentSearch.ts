/**
 * Shared state for the documentation command-palette search dialog (`AppSearch`).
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
