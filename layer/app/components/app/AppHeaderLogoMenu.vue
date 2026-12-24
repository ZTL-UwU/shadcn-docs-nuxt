<template>
  <UiContextMenuContent class="w-52">
    <template
      v-for="(group, index) in actions"
      :key="index"
    >
      <UiContextMenuSeparator v-if="index > 0" />
      <UiContextMenuItem
        v-for="action in group"
        :key="action.label"
        @select="action.onSelect"
      >
        <Icon :name="action.icon" />
        {{ action.label }}
      </UiContextMenuItem>
    </template>
  </UiContextMenuContent>
</template>

<script setup lang="ts">
import type { LogoAssetAction } from '../../composables/useLogoAssets';

defineProps<{
  actions: LogoAssetAction[][];
}>();
</script>
