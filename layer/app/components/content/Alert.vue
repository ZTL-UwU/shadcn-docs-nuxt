<template>
  <Callout
    :color="color"
    :icon="icon"
    :title="title"
    :to="to"
    :target="target"
    :external="external"
    :show-link-icon="showLinkIcon"
  >
    <template
      v-if="$slots.title"
      #title
    >
      <slot name="title" />
    </template>
    <slot />
  </Callout>
</template>

<script setup lang="ts">
import type { ProseColor } from '../../utils/mdcSlots';
import { warnDeprecated } from '../../utils/mdcSlots';

/** v1 `::alert`, kept as a deprecated alias of `::callout`. */
const props = withDefaults(defineProps<{
  type?: 'default' | 'info' | 'note' | 'success' | 'example' | 'warning' | 'danger' | 'secondary';
  title?: string;
  icon?: string;
  to?: string;
  target?: string;
  external?: boolean;
  showLinkIcon?: boolean;
}>(), {
  type: 'default',
  showLinkIcon: true,
});

const typeToColor: Record<string, ProseColor> = {
  default: 'neutral',
  info: 'info',
  note: 'info',
  success: 'success',
  example: 'primary',
  warning: 'warning',
  danger: 'error',
  secondary: 'secondary',
};

const color = computed(() => typeToColor[props.type] ?? 'neutral');

warnDeprecated('alert', '`::alert` is deprecated. Use `::callout{color}` or `::note`, `::tip`, `::warning`, `::caution` instead (`type="danger"` becomes `color="error"`).');
</script>
