<template>
  <ul
    v-if="authors?.length"
    class="flex flex-wrap items-center gap-x-4 gap-y-2"
    data-slot="app-authors"
  >
    <li
      v-for="author in authors"
      :key="author.name"
    >
      <component
        :is="linked && author.to ? AppLink : 'span'"
        v-bind="linked && author.to ? { to: author.to, target: author.target } : {}"
        class="group/author inline-flex items-center gap-2 text-sm"
      >
        <UiAvatar
          :size="size"
          aria-hidden="true"
        >
          <UiAvatarImage
            v-if="author.avatar"
            :src="assetUrl(author.avatar)"
            alt=""
          />
          <UiAvatarFallback class="text-xs">
            {{ initials(author.name) }}
          </UiAvatarFallback>
        </UiAvatar>
        <span class="flex flex-col leading-tight">
          <span
            class="font-medium text-foreground"
            :class="{ 'underline-offset-4 group-hover/author:underline': linked && author.to }"
          >{{ author.name }}</span>
          <span
            v-if="showUsername && author.username"
            class="text-xs text-muted-foreground"
          >@{{ author.username }}</span>
        </span>
      </component>
    </li>
  </ul>
</template>

<script setup lang="ts">
import type { PageAuthor } from '../../types';
import AppLink from './AppLink.vue';

withDefaults(defineProps<{
  authors?: PageAuthor[];
  /** Render author entries as links when they have a `to`. */
  linked?: boolean;
  showUsername?: boolean;
  size?: 'sm' | 'default' | 'lg';
}>(), {
  linked: true,
  showUsername: false,
  size: 'sm',
});

const assetUrl = useAssetUrl();

function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map(part => part.charAt(0).toUpperCase())
    .join('');
}
</script>
