<template>
  <component
    :is="as"
    data-slot="field-group"
    class="my-6 divide-y divide-border border-y border-border"
  >
    <slot />
  </component>
</template>

<script setup lang="ts">
const { as = 'div' } = defineProps<{ as?: string }>();
</script>
