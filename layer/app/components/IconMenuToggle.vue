<template>
  <span
    class="relative inline-flex size-4 items-center justify-center"
    aria-hidden="true"
  >
    <span
      class="absolute h-0.5 w-4 rounded-full bg-current transition-transform duration-200"
      :class="open ? 'translate-y-0 rotate-45' : '-translate-y-1'"
    />
    <span
      class="absolute h-0.5 w-4 rounded-full bg-current transition-transform duration-200"
      :class="open ? 'translate-y-0 -rotate-45' : 'translate-y-1'"
    />
  </span>
</template>

<script setup lang="ts">
defineProps<{
  open?: boolean;
}>();
</script>
