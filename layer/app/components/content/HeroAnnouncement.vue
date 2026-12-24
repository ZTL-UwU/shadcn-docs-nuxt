<template>
  <component
    :is="announcement.to ? AppLink : 'span'"
    :to="announcement.to"
    :target="announcement.to ? announcement.target : undefined"
    data-slot="hero-announcement"
    :class="cn(
      'group/announcement inline-flex items-center gap-2 rounded-full border border-border bg-background px-3 py-1 text-xs font-medium text-foreground shadow-xs',
      announcement.to && 'transition-colors hover:bg-muted',
    )"
  >
    <SmartIcon
      v-if="announcement.icon"
      :name="announcement.icon"
      class="size-3.5"
      aria-hidden="true"
    />
    {{ announcement.title }}
    <Icon
      v-if="announcement.to"
      name="lucide:arrow-right"
      class="size-3.5 text-muted-foreground transition-transform group-hover/announcement:translate-x-0.5"
      aria-hidden="true"
    />
  </component>
</template>

<script setup lang="ts">
import { AppLink } from '#components';
import { cn } from '../../lib/utils';

export interface HeroAnnouncementData {
  title: string;
  icon?: string;
  to?: string;
  target?: string;
}

defineProps<{ announcement: HeroAnnouncementData }>();
</script>
