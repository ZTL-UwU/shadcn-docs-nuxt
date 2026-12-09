<template>
  <code
    data-slot="prose-code"
    :class="cn(
      'relative rounded-md px-[0.3rem] py-[0.2rem] font-mono text-[0.8125rem] break-words outline-none',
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
