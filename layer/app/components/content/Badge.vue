<template>
  <UiBadge
    :as="to ? NuxtLink : 'span'"
    :to="link"
    :target="to ? target : undefined"
    :variant="tone ? 'outline' : variant"
    data-slot="prose-badge"
    :class="cn(
      'align-middle **:[strong]:text-current',
      size === 'sm' && 'h-4 px-1.5 text-[0.6875rem]',
      tone && ['border-transparent', proseColorClasses[tone].soft],
      props.class,
    )"
  >
    <Icon
      v-if="icon"
      :name="icon"
      data-icon="inline-start"
    />
    <slot mdc-unwrap="p">
      {{ label }}
    </slot>
  </UiBadge>
</template>

<script setup lang="ts">
import type { HTMLAttributes } from 'vue';
import type { ProseColor } from '../../utils/mdcSlots';
import { NuxtLink } from '#components';
import { cn } from '../../lib/utils';
import { proseColorClasses, resolveProseColor, useLocalizedLink } from '../../utils/mdcSlots';

const props = withDefaults(defineProps<{
  label?: string;
  icon?: string;
  variant?: 'default' | 'secondary' | 'destructive' | 'outline';
  /** Semantic tint. `type` is the v1 name and still works. */
  color?: ProseColor;
  type?: 'default' | 'info' | 'warning' | 'success' | 'danger' | 'lime';
  size?: 'sm' | 'md';
  to?: string;
  target?: string;
  class?: HTMLAttributes['class'];
}>(), {
  variant: 'default',
  size: 'md',
});

const link = useLocalizedLink(() => props.to);

const typeToColor: Record<string, ProseColor | undefined> = {
  default: undefined,
  info: 'info',
  warning: 'warning',
  success: 'success',
  lime: 'success',
  danger: 'error',
};

const tone = computed<ProseColor | undefined>(() => {
  if (props.color) {
    return props.color === 'neutral' ? undefined : resolveProseColor(props.color);
  }
  return props.type ? typeToColor[props.type] : undefined;
});
</script>
