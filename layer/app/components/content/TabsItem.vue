<template>
  <div
    data-slot="tabs-item"
    class="[&>*:first-child]:mt-0! [&>*:last-child]:mb-0!"
  >
    <slot />
  </div>
</template>

<script setup lang="ts">
/** One panel of `::tabs`. `Tabs` reads `label` and `icon` from the vnode. */
defineProps<{
  label?: string;
  icon?: string;
  description?: string;
}>();
</script>
