<template>
  <span>
    <template
      v-for="(part, index) in parts"
      :key="index"
    >
      <mark
        v-if="part.match"
        class="rounded-[2px] bg-transparent font-semibold text-foreground underline decoration-primary/40 underline-offset-2"
      >{{ part.text }}</mark>
      <template v-else>{{ part.text }}</template>
    </template>
  </span>
</template>

<script setup lang="ts">
import type { HighlightPart } from '../../composables/useContentSearch';

defineProps<{
  parts: HighlightPart[];
}>();
</script>
