<template>
  <component
    :is="`h${level}`"
    :id="id"
    :data-slot="`prose-h${level}`"
    :class="cn('group/heading relative scroll-mt-[calc(var(--docs-offset)+1.5rem)] text-foreground', levelClasses[level])"
  >
    <a
      v-if="showAnchor"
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
import { cn } from '../../lib/utils';

const props = defineProps<{
  level: 1 | 2 | 3 | 4 | 5 | 6;
  id?: string;
}>();

const levelClasses: Record<number, string> = {
  1: 'mt-2 text-3xl font-semibold tracking-tight',
  2: 'mt-12 text-xl font-semibold tracking-tight first:mt-0',
  3: 'mt-8 text-lg font-semibold tracking-tight',
  4: 'mt-8 text-base font-semibold tracking-tight',
  5: 'mt-6 text-sm font-semibold',
  6: 'mt-6 text-sm font-medium text-muted-foreground',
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
</script>
