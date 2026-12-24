<template>
  <Callout
    color="error"
    :icon="icon"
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
/** `::caution` callout. Accepts every `Callout` prop except `color`. */
withDefaults(defineProps<{ icon?: string }>(), {
  icon: 'lucide:circle-alert',
});
</script>
