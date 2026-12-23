<template>
  <div
    data-slot="code-preview"
    class="my-6 overflow-hidden rounded-xl border border-border [[data-slot=code-group]_&]:my-0 [[data-slot=code-group]_&]:rounded-none [[data-slot=code-group]_&]:border-0"
  >
    <div class="flex min-h-32 flex-col justify-center p-6">
      <div class="[&>*:first-child]:mt-0! [&>*:last-child]:mb-0!">
        <slot />
      </div>
    </div>
    <div
      v-if="$slots.code"
      class="border-t border-border [&_[data-slot=code-block]]:my-0 [&_[data-slot=code-block]]:rounded-none [&_[data-slot=code-block]]:border-0"
    >
      <slot name="code" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { IN_CODE_PREVIEW } from '../../utils/mdcSlots';

provide(IN_CODE_PREVIEW, true);
</script>
