<template>
  <ul class="flex flex-wrap items-center gap-x-6 gap-y-3 pt-1">
    <li
      v-for="author in authors"
      :key="author.name"
    >
      <component
        :is="author.to ? AppLink : 'div'"
        v-bind="author.to ? { to: author.to, target: author.target } : {}"
        class="group/author flex items-center gap-2.5"
      >
        <UiAvatar class="size-8">
          <UiAvatarImage
            v-if="author.avatar"
            :src="author.avatar"
            :alt="author.name"
          />
          <UiAvatarFallback class="text-xs">
            {{ initials(author.name) }}
          </UiAvatarFallback>
        </UiAvatar>
        <span class="flex flex-col">
          <span class="text-sm leading-tight font-medium group-hover/author:underline">{{ author.name }}</span>
          <span
            v-if="author.username"
            class="text-xs text-muted-foreground"
          >@{{ author.username }}</span>
        </span>
      </component>
    </li>
  </ul>
</template>

<script setup lang="ts">
import type { PageAuthor } from '../../types';
import AppLink from '../app/AppLink.vue';

defineProps<{
  authors: PageAuthor[];
}>();

function initials(name: string): string {
  return name.split(/\s+/).filter(Boolean).slice(0, 2).map(part => part[0]!.toUpperCase()).join('');
}
</script>
