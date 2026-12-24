<template>
  <div
    data-slot="feature-grid"
    :class="cn('my-6 overflow-hidden rounded-xl border border-border bg-background', props.class)"
  >
    <!-- Items draw their right and bottom hairlines; the negative margins clip
         the outer ones, so short last rows leave no filled gaps. -->
    <div :class="cn('-mr-px -mb-px grid grid-cols-1', columns[cols] ?? columns[3])">
      <slot />
    </div>
  </div>
</template>

<script setup lang="ts">
import type { HTMLAttributes } from 'vue';
import { cn } from '../../lib/utils';

/** Feature cells split by hairlines instead of separate cards. */
const props = withDefaults(defineProps<{
  /** Columns from the `md` breakpoint up. */
  cols?: 2 | 3 | 4 | '2' | '3' | '4';
  class?: HTMLAttributes['class'];
}>(), {
  cols: 3,
});

const columns: Record<string, string> = {
  2: 'md:grid-cols-2',
  3: 'md:grid-cols-3',
  4: 'sm:grid-cols-2 lg:grid-cols-4',
};
</script>
