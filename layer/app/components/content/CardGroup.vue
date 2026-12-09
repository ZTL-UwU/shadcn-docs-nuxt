<template>
  <div
    data-slot="card-group"
    :class="cn('my-6 grid grid-cols-1 gap-4', columns[cols] ?? columns[2])"
  >
    <slot />
  </div>
</template>

<script setup lang="ts">
import { cn } from '../../lib/utils';

const { cols = 2 } = defineProps<{
  /** Columns from the `sm` breakpoint up. */
  cols?: 1 | 2 | 3 | 4 | 5 | 6 | `${1 | 2 | 3 | 4 | 5 | 6}`;
}>();

const columns: Record<string, string> = {
  1: 'sm:grid-cols-1',
  2: 'sm:grid-cols-2',
  3: 'sm:grid-cols-2 lg:grid-cols-3',
  4: 'sm:grid-cols-2 lg:grid-cols-4',
  5: 'sm:grid-cols-3 lg:grid-cols-5',
  6: 'sm:grid-cols-3 lg:grid-cols-6',
};
</script>
