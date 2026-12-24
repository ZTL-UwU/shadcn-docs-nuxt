<template>
  <ul
    data-slot="prose-ul"
    :class="cn(
      'list-disc ps-6 marker:text-muted-foreground [&_ul]:list-[circle] [&_ul_ul]:list-[square]',
      '[&.contains-task-list]:list-none [&.contains-task-list]:ps-1',
      proseFlow,
    )"
  >
    <slot />
  </ul>
</template>

<script setup lang="ts">
import { cn } from '../../lib/utils';
import { proseFlow } from '../../utils/proseFlow';
</script>
