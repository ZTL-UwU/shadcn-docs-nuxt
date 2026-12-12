<template>
  <code
    data-slot="prose-code"
    :class="cn(
      'relative rounded-[min(calc(var(--radius)*0.6),0.35em)] px-[0.3em] py-[0.125em] font-mono text-[0.85em] break-words outline-none forced-colors:border',
      proseColorClasses[resolveProseColor(color)].soft,
      props.class,
    )"
  ><slot /></code>
</template>

<script setup lang="ts">
import type { HTMLAttributes } from 'vue';
import type { ProseColor } from '../../utils/mdcSlots';
import { cn } from '../../lib/utils';
import { proseColorClasses, resolveProseColor } from '../../utils/mdcSlots';

/** Inline code. Fenced blocks render with `ProsePre`. */
const props = withDefaults(defineProps<{
  lang?: string;
  language?: string;
  color?: ProseColor;
  class?: HTMLAttributes['class'];
}>(), {
  color: 'neutral',
});
</script>
