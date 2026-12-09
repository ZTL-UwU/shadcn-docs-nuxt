<template>
  <UiButton
    as-child
    :variant="variant"
    :size="size"
  >
    <NuxtLink
      :to="link"
      :target="resolvedTarget"
      :rel="resolvedTarget === '_blank' ? 'noopener noreferrer' : undefined"
      data-slot="button-link"
      class="align-middle no-underline"
    >
      <Icon
        v-if="leftIcon ?? icon"
        :name="(leftIcon ?? icon)!"
        data-icon="inline-start"
        aria-hidden="true"
      />
      <slot mdc-unwrap="p">
        {{ label }}
      </slot>
      <Icon
        v-if="rightIcon ?? trailingIcon"
        :name="(rightIcon ?? trailingIcon)!"
        data-icon="inline-end"
        aria-hidden="true"
      />
    </NuxtLink>
  </UiButton>
</template>

<script setup lang="ts">
import { useLocalizedLink } from '../../utils/mdcSlots';

const props = withDefaults(defineProps<{
  label?: string;
  to?: string;
  /** Alias of `to`. */
  href?: string;
  target?: string;
  /** Shorthand for `target="_blank"`. */
  blank?: boolean;
  variant?: 'default' | 'secondary' | 'link' | 'destructive' | 'outline' | 'ghost';
  size?: 'default' | 'xs' | 'sm' | 'lg' | 'icon';
  icon?: string;
  leftIcon?: string;
  trailingIcon?: string;
  rightIcon?: string;
}>(), {
  variant: 'default',
  size: 'default',
});

const link = useLocalizedLink(() => props.to ?? props.href);
const resolvedTarget = computed(() => props.target ?? (props.blank ? '_blank' : undefined));
</script>
