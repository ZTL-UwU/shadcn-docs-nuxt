<template>
  <ul
    v-if="tags?.length"
    class="flex flex-wrap gap-1.5"
    data-slot="blog-tags"
  >
    <li
      v-for="tag in tags"
      :key="tag"
    >
      <UiBadge variant="secondary">
        {{ tag }}
      </UiBadge>
    </li>
  </ul>
</template>

<script setup lang="ts">
defineProps<{
  tags?: string[];
}>();
</script>
