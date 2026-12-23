<template>
  <AppLink
    :to="href"
    :target="target"
    data-slot="prose-a"
    class="rounded-[0.125em] font-medium underline decoration-current/30 transition-colors outline-none hover:decoration-current focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
  >
    <slot />
  </AppLink>
</template>

<script setup lang="ts">
defineProps<{
  href?: string;
  target?: string | null;
}>();

// Lets nested `ProseImg` disable its zoom button instead of nesting `<button>` inside `<a>`.
provide('shadcn-docs:in-prose-link', true);
</script>
