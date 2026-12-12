<template>
  <div
    data-slot="prose-table"
    :class="cn('w-full overflow-x-auto', proseFlow)"
  >
    <table class="w-full border-separate border-spacing-0 border-b border-border leading-normal tabular-nums">
      <slot />
    </table>
  </div>
</template>

<script setup lang="ts">
import { cn } from '../../lib/utils';
import { proseFlow } from '../../utils/proseFlow';
</script>
