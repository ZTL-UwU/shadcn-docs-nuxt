<template>
  <UiDropdownMenuContent class="w-72 p-1">
    <UiDropdownMenuItem
      v-for="(link, linkIndex) in links"
      :key="linkIndex"
      as-child
    >
      <AppLink
        :to="link.to"
        :target="link.target"
        class="items-start gap-3 px-2 py-2"
      >
        <AppIcon
          v-if="link.icon"
          :name="link.icon"
          class="mt-0.5 size-4 shrink-0 text-muted-foreground"
        />
        <span class="flex min-w-0 flex-col gap-0.5">
          <span class="font-medium">{{ link.title }}</span>
          <span
            v-if="link.description"
            class="text-xs leading-snug text-muted-foreground"
          >{{ link.description }}</span>
        </span>
      </AppLink>
    </UiDropdownMenuItem>
  </UiDropdownMenuContent>
</template>

<script setup lang="ts">
import type { HeaderNavItem } from '../../types';

defineProps<{
  links: NonNullable<HeaderNavItem['links']>;
}>();
</script>
