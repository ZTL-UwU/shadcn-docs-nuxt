<template>
  <NuxtLink
    :to="link"
    :target="announcement.target"
    data-slot="hero-announcement"
    class="group/announcement inline-flex items-center gap-2 rounded-full border border-border bg-background px-3 py-1 text-xs font-medium text-foreground shadow-xs transition-colors hover:bg-muted"
  >
    <Icon
      v-if="announcement.icon"
      :name="announcement.icon"
      class="size-3.5"
      aria-hidden="true"
    />
    {{ announcement.title }}
    <Icon
      name="lucide:arrow-right"
      class="size-3.5 text-muted-foreground transition-transform group-hover/announcement:translate-x-0.5"
      aria-hidden="true"
    />
  </NuxtLink>
</template>

<script setup lang="ts">
import { useLocalizedLink } from '../../utils/mdcSlots';

export interface HeroAnnouncementData {
  title: string;
  icon?: string;
  to?: string;
  target?: string;
}

const props = defineProps<{ announcement: HeroAnnouncementData }>();

const link = useLocalizedLink(() => props.announcement.to);
</script>
