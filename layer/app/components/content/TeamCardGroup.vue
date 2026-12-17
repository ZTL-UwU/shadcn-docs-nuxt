<template>
  <div
    data-slot="team-card-group"
    :class="cn('my-6 grid grid-cols-1 gap-4', columns[cols] ?? columns[2])"
  >
    <slot />
  </div>
</template>

<script setup lang="ts">
import { cn } from '../../lib/utils';

const { cols = 2 } = defineProps<{
  cols?: 1 | 2 | 3 | 4 | `${1 | 2 | 3 | 4}`;
}>();

const columns: Record<string, string> = {
  1: 'sm:grid-cols-1',
  2: 'sm:grid-cols-2',
  3: 'sm:grid-cols-2 lg:grid-cols-3',
  4: 'sm:grid-cols-2 lg:grid-cols-4',
};
</script>
