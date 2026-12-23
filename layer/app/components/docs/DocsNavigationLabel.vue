<template>
  <AppIcon
    v-if="icon && !hideIcon"
    :name="icon"
    class="size-4 shrink-0"
  />
  <span
    class="min-w-0"
    :class="item.navTruncate === false ? 'text-pretty' : 'truncate'"
  >{{ item.title }}</span>
  <span
    v-if="badges.length"
    class="flex shrink-0 items-center gap-1"
  >
    <DocsBadge
      v-for="(badge, index) in badges"
      :key="index"
      :badge="badge"
    />
  </span>
</template>

<script setup lang="ts">
import type { ContentNavigationItem } from '@nuxt/content';
import type { PageBadge } from '../../types';

const props = defineProps<{
  item: ContentNavigationItem;
  hideIcon?: boolean;
}>();

const icon = computed(() => typeof props.item.icon === 'string' ? props.item.icon : undefined);
const badges = computed(() => (Array.isArray(props.item.navBadges) ? props.item.navBadges : []) as PageBadge[]);
</script>
