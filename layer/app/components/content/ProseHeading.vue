<template>
  <component
    :is="`h${level}`"
    :id="id"
    :data-slot="`prose-h${level}`"
    :class="cn('group/heading relative scroll-mt-(--docs-scroll-offset) font-semibold text-foreground first:mt-0 [:is(h1,h2,h3,h4,h5,h6)+&]:mt-[1em] [hr+&]:mt-[1.25em]', levelClasses[level])"
  >
    <template v-if="showAnchor && hasNestedLink">
      <slot />
      <a
        :href="`#${id}`"
        :aria-label="anchorLabel"
        class="ml-2 inline-block align-middle text-muted-foreground opacity-0 transition-opacity outline-none group-hover/heading:opacity-100 group-focus-within/heading:opacity-100 hover:text-foreground focus-visible:opacity-100 focus-visible:ring-2 focus-visible:ring-ring"
      >
        <Icon
          name="lucide:link"
          class="size-[0.7em]"
          aria-hidden="true"
        />
      </a>
    </template>
    <a
      v-else-if="showAnchor"
      :href="`#${id}`"
      class="no-underline outline-none focus-visible:underline"
    >
      <slot />
      <Icon
        name="lucide:link"
        class="ml-2 inline-block size-[0.7em] align-middle text-muted-foreground opacity-0 transition-opacity group-hover/heading:opacity-100 group-focus-within/heading:opacity-100"
        aria-hidden="true"
      />
    </a>
    <slot v-else />
  </component>
</template>

<script setup lang="ts">
import type { VNode, VNodeArrayChildren } from 'vue';
import { isVNode, Text } from 'vue';
import { cn } from '../../lib/utils';
import { getVNodeTag } from '../../utils/mdcSlots';

const props = defineProps<{
  level: 1 | 2 | 3 | 4 | 5 | 6;
  id?: string;
}>();

const slots = useSlots();

// Scale and spacing from shadcn/typeset. Sizes are `em` so headings follow the
// surrounding text; each top margin works out to the 1.25em block flow.
const levelClasses: Record<number, string> = {
  1: 'mt-[1.25em] text-[1.75em] leading-[1.3] [&_code]:text-[0.9em]',
  2: 'mt-[1.75em] text-[1.25em] leading-[1.4] [&_code]:text-[0.9em]',
  3: 'mt-[1.25em] text-[1.125em] leading-[1.45] [&_code]:text-[0.9em]',
  4: 'mt-[1.25em] text-[1em] leading-[1.5] [&_code]:text-[0.9em]',
  5: 'mt-[calc(1.25em/0.875)] text-[0.875em] leading-[1.5] font-medium text-muted-foreground',
  6: 'mt-[calc(1.25em/0.8125)] text-[0.8125em] leading-[1.5] font-medium tracking-[0.08em] text-muted-foreground uppercase',
};

const anchorLinks = useRuntimeConfig().public.mdc?.headings?.anchorLinks as boolean | Record<string, boolean> | undefined;

const showAnchor = computed(() => {
  if (!props.id) {
    return false;
  }
  if (typeof anchorLinks === 'boolean') {
    return anchorLinks;
  }
  return !!anchorLinks?.[`h${props.level}`];
});

const LINK_TAGS = new Set(['a', 'ProseA', 'AppLink', 'NuxtLink']);

function containsLink(nodes: VNodeArrayChildren | VNode | unknown): boolean {
  if (Array.isArray(nodes)) {
    return nodes.some(containsLink);
  }
  if (!isVNode(nodes)) {
    return false;
  }
  const tag = getVNodeTag(nodes);
  if (tag && LINK_TAGS.has(tag)) {
    return true;
  }
  if (Array.isArray(nodes.children)) {
    return nodes.children.some(containsLink);
  }
  if (nodes.children && typeof nodes.children === 'object' && 'default' in nodes.children && typeof nodes.children.default === 'function') {
    return containsLink((nodes.children as { default: () => unknown }).default());
  }
  return false;
}

function extractText(nodes: VNodeArrayChildren | VNode | unknown): string {
  if (Array.isArray(nodes)) {
    return nodes.map(extractText).join('');
  }
  if (typeof nodes === 'string') {
    return nodes;
  }
  if (!isVNode(nodes)) {
    return '';
  }
  if (nodes.type === Text) {
    return String(nodes.children ?? '');
  }
  if (typeof nodes.children === 'string') {
    return nodes.children;
  }
  if (Array.isArray(nodes.children)) {
    return nodes.children.map(extractText).join('');
  }
  if (nodes.children && typeof nodes.children === 'object' && 'default' in nodes.children && typeof nodes.children.default === 'function') {
    return extractText((nodes.children as { default: () => unknown }).default());
  }
  return '';
}

const slotNodes = computed(() => slots.default?.() ?? []);
// Avoid nesting `<a>` inside `<a>` when the heading itself contains a link.
const hasNestedLink = computed(() => containsLink(slotNodes.value));
const anchorLabel = computed(() => extractText(slotNodes.value).trim() || props.id || '');
</script>
