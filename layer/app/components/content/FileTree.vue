<template>
  <div
    data-slot="file-tree"
    class="my-6 overflow-hidden rounded-xl border border-border bg-muted/40 text-sm"
  >
    <div
      v-if="title"
      class="flex h-10 items-center gap-2 border-b border-border px-4 text-[0.8125rem] font-medium"
    >
      <Icon
        v-if="icon"
        :name="icon"
        class="size-4 text-muted-foreground"
        aria-hidden="true"
      />
      {{ title }}
    </div>
    <TreeRoot
      v-slot="{ flattenItems }"
      v-model:expanded="expanded"
      :items="entries"
      :get-key="entry => entry.key"
      :get-children="entry => entry.children"
      class="overflow-x-auto p-2 font-mono text-[0.8125rem] leading-6"
    >
      <TreeItem
        v-for="item in flattenItems"
        :key="item._id"
        v-slot="{ isExpanded }"
        v-bind="item.bind"
        :class="cn(
          'flex w-max min-w-full items-center gap-1.5 rounded-md px-2 py-0.5 outline-none select-none focus-visible:ring-2 focus-visible:ring-ring/50',
          item.hasChildren ? 'cursor-pointer hover:bg-muted' : 'cursor-default',
          item.value.highlighted && 'bg-muted font-semibold text-foreground',
          item.value.diff === 'add' && 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400',
          item.value.diff === 'remove' && 'bg-destructive/10 text-destructive line-through decoration-destructive/40',
        )"
        :style="{ paddingLeft: `${(item.level - 1) * 1.25 + 0.5}rem` }"
        @select="onSelect($event, item.value)"
      >
        <Icon
          v-if="showArrow"
          name="lucide:chevron-right"
          :class="cn('size-3.5 shrink-0 text-muted-foreground transition-transform', isExpanded && 'rotate-90', !item.hasChildren && 'invisible')"
          aria-hidden="true"
        />
        <Icon
          v-if="showIcon && item.value.kind !== 'ellipsis'"
          :name="item.hasChildren || item.value.kind === 'folder'
            ? (isExpanded ? 'lucide:folder-open' : 'lucide:folder')
            : getFileIcon(item.value.name)"
          class="size-4 shrink-0 text-muted-foreground"
          aria-hidden="true"
        />
        <span :class="item.value.kind === 'ellipsis' ? 'text-muted-foreground' : item.value.diff ? undefined : 'text-foreground/90'">
          {{ item.value.kind === 'folder' && autoSlash ? `${item.value.name}/` : item.value.name }}
        </span>
      </TreeItem>
    </TreeRoot>
  </div>
</template>

<script setup lang="ts">
import type { TreeItemSelectEvent } from 'reka-ui';
import { TreeItem, TreeRoot } from 'reka-ui';
import { cn } from '../../lib/utils';

interface FileTreeNamedFolder {
  name: string;
  children?: FileTreeInput[] | null;
}

type FileTreeInput = string | number | FileTreeNamedFolder | { [name: string]: FileTreeInput[] | null | undefined };

interface FileTreeEntry {
  key: string;
  name: string;
  kind: 'file' | 'folder' | 'ellipsis';
  highlighted: boolean;
  diff?: 'add' | 'remove';
  children?: FileTreeEntry[];
}

const props = withDefaults(defineProps<{
  /** Nested YAML list. `^name^` highlights, `+ name`/`- name` mark diffs, `...` elides. */
  tree?: FileTreeInput[];
  title?: string;
  icon?: string;
  /** Append `/` to folder names. */
  autoSlash?: boolean;
  /** Show the expand arrow before folders. */
  showArrow?: boolean;
  showIcon?: boolean;
}>(), {
  tree: () => [],
  autoSlash: true,
  showArrow: false,
  showIcon: true,
});

const { getFileIcon } = useFileIcon();

function parseLabel(raw: string) {
  let name = raw.trim();
  let diff: FileTreeEntry['diff'];
  if (/^\+\s/.test(name)) {
    diff = 'add';
    name = name.slice(2).trim();
  } else if (/^-\s/.test(name)) {
    diff = 'remove';
    name = name.slice(2).trim();
  }
  const highlighted = /^\^.*\^$/.test(name);
  if (highlighted) {
    name = name.slice(1, -1);
  }
  return { name, diff, highlighted };
}

function isNamedFolder(value: unknown): value is FileTreeNamedFolder {
  return !!value
    && typeof value === 'object'
    && !Array.isArray(value)
    && typeof (value as Record<string, unknown>).name === 'string';
}

/**
 * `remark-mdc` runs `flat.unflatten()` on MDC YAML props, splitting dotted
 * folder keys like `.github:` into `[{ github: [...] }]` (an empty segment
 * counts as index 0) and numeric prefixes like `1.docs:` into sparse arrays
 * `[null, { docs: [...] }]`.
 * Rejoin those segments back into `[rawName, children]` pairs.
 */
function unwrapFolderPairs(input: unknown): Array<[string, FileTreeInput[] | null | undefined]> {
  if (!input || typeof input !== 'object') {
    return [];
  }
  if (Array.isArray(input)) {
    const pairs: Array<[string, FileTreeInput[] | null | undefined]> = [];
    input.forEach((value, idx) => {
      if (value === null || value === undefined) {
        return;
      }
      if (Array.isArray(value)) {
        pairs.push([String(idx), value as FileTreeInput[]]);
      } else if (typeof value === 'object') {
        for (const [childName, children] of unwrapFolderPairs(value)) {
          pairs.push([`${idx || ''}.${childName}`, children]);
        }
      }
    });
    return pairs;
  }
  if (isNamedFolder(input)) {
    return [[input.name, input.children]];
  }
  const pairs: Array<[string, FileTreeInput[] | null | undefined]> = [];
  for (const [rawName, value] of Object.entries(input as Record<string, unknown>)) {
    if (value === null || value === undefined || Array.isArray(value)) {
      pairs.push([rawName, value as FileTreeInput[] | null | undefined]);
    } else if (typeof value === 'object') {
      for (const [childName, children] of unwrapFolderPairs(value)) {
        pairs.push([`${rawName}.${childName}`, children]);
      }
    }
  }
  return pairs;
}

function toEntries(inputs: FileTreeInput[] | null | undefined, parent: string): FileTreeEntry[] {
  if (!Array.isArray(inputs)) {
    return [];
  }
  return inputs.flatMap<FileTreeEntry>((input, index) => {
    if (typeof input === 'string' || typeof input === 'number') {
      const label = parseLabel(String(input));
      const kind = label.name === '...' || label.name === '…' ? 'ellipsis' : 'file';
      return [{ key: `${parent}/${index}:${label.name}`, kind, ...label }];
    }
    return unwrapFolderPairs(input).map(([rawName, children], offset) => {
      const label = parseLabel(rawName);
      const key = `${parent}/${index}.${offset}:${label.name}`;
      const childEntries = toEntries(children, key);
      return {
        key,
        kind: 'folder' as const,
        ...label,
        children: childEntries.length ? childEntries : undefined,
      };
    });
  });
}

const entries = computed(() => toEntries(props.tree, ''));

const folderKeys = computed(() => {
  const keys: string[] = [];
  const visit = (list: FileTreeEntry[]) => list.forEach((entry) => {
    if (entry.children) {
      keys.push(entry.key);
      visit(entry.children);
    }
  });
  visit(entries.value);
  return keys;
});

const expanded = ref(folderKeys.value);

/** Nothing here is selectable. Clicks already toggle folders; Enter and Space do it here. */
function onSelect(event: TreeItemSelectEvent<FileTreeEntry>, entry: FileTreeEntry) {
  event.preventDefault();
  if (entry.children && event.detail.originalEvent.type === 'keydown') {
    expanded.value = expanded.value.includes(entry.key)
      ? expanded.value.filter(key => key !== entry.key)
      : [...expanded.value, entry.key];
  }
}
</script>
