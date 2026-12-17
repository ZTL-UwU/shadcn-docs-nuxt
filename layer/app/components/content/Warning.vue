<template>
  <Callout
    color="warning"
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
/** `::warning` callout. Accepts every `Callout` prop except `color`. */
withDefaults(defineProps<{ icon?: string }>(), {
  icon: 'lucide:triangle-alert',
});
</script>
