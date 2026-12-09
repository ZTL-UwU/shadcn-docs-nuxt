<template>
  <LazyAppSearchDialog v-if="requested" />
</template>

<script setup lang="ts">
const { open, toggle } = useContentSearch();

// The dialog, the command list and Fuse.js load on first use, not with the page.
const requested = ref(open.value);
watch(open, (value) => {
  if (value) {
    requested.value = true;
  }
});

useShortcuts({
  meta_k: {
    usingInput: true,
    handler: toggle,
  },
});
</script>
