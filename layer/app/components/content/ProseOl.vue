<template>
  <ol
    data-slot="prose-ol"
    :class="cn('list-decimal ps-6 marker:text-muted-foreground', proseFlow)"
  >
    <slot />
  </ol>
</template>

<script setup lang="ts">
import { cn } from '../../lib/utils';
import { proseFlow } from '../../utils/proseFlow';
</script>
