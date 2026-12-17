<template>
  <blockquote
    data-slot="prose-blockquote"
    :class="cn('border-s-2 border-border ps-4 [&>:first-child]:mt-0', proseFlow)"
  >
    <slot />
  </blockquote>
</template>

<script setup lang="ts">
import { cn } from '../../lib/utils';
import { proseFlow } from '../../utils/proseFlow';
</script>
