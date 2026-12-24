import type { MaybeRefOrGetter } from 'vue';

export interface CodeTreeEntry {
  name: string;
  /** Full path; folders have no trailing slash. */
  path: string;
  children?: CodeTreeEntry[];
}

function sortEntries(entries: CodeTreeEntry[]): CodeTreeEntry[] {
  return entries
    .sort((a, b) => {
      if (!!a.children !== !!b.children) {
        return a.children ? -1 : 1;
      }
      return a.name.localeCompare(b.name);
    })
    .map(entry => entry.children ? { ...entry, children: sortEntries(entry.children) } : entry);
}

/** Builds a folder tree (folders first, then files, by name) from file paths. */
export function buildCodeTree(paths: string[]): CodeTreeEntry[] {
  const root: CodeTreeEntry[] = [];
  for (const path of paths) {
    const parts = path.split('/').filter(Boolean);
    let level = root;
    parts.forEach((name, index) => {
      const entryPath = parts.slice(0, index + 1).join('/');
      const isFile = index === parts.length - 1;
      let entry = level.find(item => item.name === name && !!item.children === !isFile);
      if (!entry) {
        entry = isFile ? { name, path: entryPath } : { name, path: entryPath, children: [] };
        level.push(entry);
      }
      if (entry.children) {
        level = entry.children;
      }
    });
  }
  return sortEntries(root);
}

/** Folder paths that contain `path` (`a/b/c.ts` gives `a`, `a/b`). */
export function ancestorFolders(path: string): string[] {
  const parts = path.split('/');
  return parts.slice(0, -1).map((_, index) => parts.slice(0, index + 1).join('/'));
}

/**
 * Selection and expansion state of a `CodeTree`. Paths come from the slot,
 * which is only readable during render, so the defaults are computed lazily
 * and user choices override them.
 */
export function useCodeTreeState(
  paths: MaybeRefOrGetter<string[]>,
  options: { defaultValue?: MaybeRefOrGetter<string | undefined>; expandAll?: MaybeRefOrGetter<boolean | undefined> } = {},
) {
  const selected = ref<string>();
  const expandedOverride = ref<string[]>();

  const tree = computed(() => buildCodeTree(toValue(paths)));

  const active = computed(() => {
    const files = toValue(paths);
    const preferred = selected.value ?? toValue(options.defaultValue);
    return preferred && files.includes(preferred) ? preferred : files[0];
  });

  const expanded = computed<string[]>({
    get: () => {
      if (expandedOverride.value) {
        return expandedOverride.value;
      }
      if (toValue(options.expandAll)) {
        return [...new Set(toValue(paths).flatMap(ancestorFolders))];
      }
      return active.value ? ancestorFolders(active.value) : [];
    },
    set: (value) => {
      expandedOverride.value = value;
    },
  });

  function select(path: string) {
    selected.value = path;
  }

  return { tree, active, expanded, select };
}
