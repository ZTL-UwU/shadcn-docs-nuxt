<template>
  <UiBadge
    :variant="variant"
    :class="cn(size === 'sm' && 'h-4 px-1.5 text-[0.625rem]', props.class)"
  >
    <AppIcon
      v-if="badge.icon"
      :name="badge.icon"
      :size="12"
    />
    {{ badge.value }}
  </UiBadge>
</template>

<script setup lang="ts">
import type { HTMLAttributes } from 'vue';
import type { PageBadge } from '../../types';
import { cn } from '../../lib/utils';

const props = defineProps<{
  badge: PageBadge;
  class?: HTMLAttributes['class'];
}>();

// `type` is the v1 semantic name; it maps onto the token-based badge variants.
const TYPE_VARIANTS: Record<NonNullable<PageBadge['type']>, NonNullable<PageBadge['variant']>> = {
  default: 'secondary',
  info: 'outline',
  success: 'outline',
  warning: 'outline',
  lime: 'default',
  danger: 'destructive',
};

const variant = computed(() => props.badge.variant ?? (props.badge.type ? TYPE_VARIANTS[props.badge.type] : 'secondary'));
const size = computed(() => props.badge.size ?? 'sm');
</script>
