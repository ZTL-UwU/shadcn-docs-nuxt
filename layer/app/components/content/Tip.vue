<template>
  <Callout
    color="success"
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
/** `::tip` callout. Accepts every `Callout` prop except `color`. */
withDefaults(defineProps<{ icon?: string }>(), {
  icon: 'lucide:lightbulb',
});
</script>
