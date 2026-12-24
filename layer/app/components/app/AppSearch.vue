<template>
  <LazyAppSearchDialog v-if="requested" />
</template>

<script setup lang="ts">
const { open, warmed, toggle } = useContentSearch();

// The dialog and search index load on first intent (hover/focus or open), not with the page.
const requested = ref(open.value || warmed.value);
watch([open, warmed], ([isOpen, isWarmed]) => {
  if (isOpen || isWarmed) {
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
