<template>
  <p
    data-slot="prose-p"
    :class="cn('leading-7', proseFlow)"
  >
    <slot />
  </p>
</template>

<script setup lang="ts">
import { cn } from '../../lib/utils';
import { proseFlow } from '../../utils/proseFlow';
</script>
