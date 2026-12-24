<template>
  <ProseHeading
    :id="id"
    :level="5"
  >
    <slot />
  </ProseHeading>
</template>

<script setup lang="ts">
defineProps<{ id?: string }>();
</script>
