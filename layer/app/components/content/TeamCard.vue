<template>
  <div
    data-slot="team-card"
    :class="cn(
      'flex min-w-0 gap-4 rounded-xl bg-card p-5 text-card-foreground ring-1 ring-foreground/10',
      center ? 'flex-col items-center text-center' : 'flex-row items-start',
    )"
  >
    <UiAvatar class="size-16 shrink-0">
      <UiAvatarImage
        v-if="avatar"
        :src="assetUrl(avatar)"
        :alt="name"
      />
      <UiAvatarFallback>{{ initials }}</UiAvatarFallback>
    </UiAvatar>
    <div :class="cn('flex max-w-full min-w-0 flex-col gap-1 wrap-break-word [&>p]:max-w-full', center && 'items-center')">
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
          <AppLink
            :to="link.to"
            :target="link.target ?? (isExternalLink(link.to) ? '_blank' : undefined)"
            :aria-label="link.label ?? link.to"
          >
            <Icon
              :name="link.icon"
              aria-hidden="true"
            />
          </AppLink>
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

const assetUrl = useAssetUrl();

const initials = computed(() => props.name.split(/\s+/).map(part => part[0]).join('').slice(0, 2).toUpperCase());
</script>
