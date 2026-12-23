<template>
  <UiButton
    as-child
    :variant="variant"
    :size="size"
  >
    <AppLink
      :to="to ?? href"
      :target="resolvedTarget"
      data-slot="button-link"
      class="my-1 align-middle no-underline has-[+[data-slot=button-link]]:me-2 in-data-[slot=hero-actions]:m-0!"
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
    </AppLink>
  </UiButton>
</template>

<script setup lang="ts">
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

const resolvedTarget = computed(() => props.target ?? (props.blank ? '_blank' : undefined));
</script>
