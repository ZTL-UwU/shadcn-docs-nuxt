<template>
  <ProseKbd
    :value="value"
    :size="size"
  >
    <template
      v-if="$slots.default"
      #default
    >
      <slot />
    </template>
  </ProseKbd>
</template>

<script setup lang="ts">
import { warnDeprecated } from '../../utils/mdcSlots';

/** v1 `:shortcut`, kept as a deprecated alias of `:kbd`. */
defineProps<{
  value?: string;
  size?: 'xs' | 'sm' | 'md';
}>();

warnDeprecated('shortcut', '`:shortcut` is deprecated. Use `:kbd{value}` instead.');
</script>
