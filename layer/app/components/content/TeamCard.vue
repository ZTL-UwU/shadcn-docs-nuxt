<template>
  <div
    data-slot="team-card"
    :class="cn(
      'flex gap-4 rounded-xl bg-card p-5 text-card-foreground ring-1 ring-foreground/10',
      center ? 'flex-col items-center text-center' : 'flex-row items-start',
    )"
  >
    <UiAvatar class="size-16 shrink-0">
      <UiAvatarImage
        v-if="avatar"
        :src="avatar"
        :alt="name"
      />
      <UiAvatarFallback>{{ initials }}</UiAvatarFallback>
    </UiAvatar>
    <div :class="cn('flex min-w-0 flex-col gap-1', center && 'items-center')">
      <p class="font-medium text-foreground">
        {{ name }}
      </p>
      <p
        v-if="title"
        class="text-sm text-muted-foreground"
      >
        {{ title }}
      </p>
      <div
        v-if="links?.length"
        class="mt-2 flex flex-wrap gap-1"
      >
        <UiButton
          v-for="link in links"
          :key="link.to"
          as-child
          variant="ghost"
          size="icon-sm"
        >
          <NuxtLink
            :to="link.to"
            :target="link.target ?? '_blank'"
            rel="noopener noreferrer"
            :aria-label="link.label ?? link.to"
          >
            <Icon
              :name="link.icon"
              aria-hidden="true"
            />
          </NuxtLink>
        </UiButton>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { cn } from '../../lib/utils';

const props = withDefaults(defineProps<{
  name: string;
  title?: string;
  avatar?: string;
  links?: { icon: string; to: string; target?: string; label?: string }[];
  center?: boolean;
}>(), {
  center: true,
});

const initials = computed(() => props.name.split(/\s+/).map(part => part[0]).join('').slice(0, 2).toUpperCase());
</script>
