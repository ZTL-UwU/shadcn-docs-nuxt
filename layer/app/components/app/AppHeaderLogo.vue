<template>
  <UiContextMenu v-if="hasLogo && actions.length">
    <UiContextMenuTrigger as-child>
      <AppLink
        to="/"
        data-slot="app-header-logo"
        class="flex shrink-0 items-center gap-2 rounded-md text-foreground outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
        :aria-label="title || undefined"
      >
        <img
          v-if="headerImages.light"
          :src="headerImages.light"
          :alt="alt"
          :class="cn('h-6 w-auto shrink-0 dark:hidden', appConfig.header?.logo?.class)"
        >
        <img
          v-if="headerImages.dark"
          :src="headerImages.dark"
          :alt="alt"
          :class="cn('hidden h-6 w-auto shrink-0 dark:block', appConfig.header?.logo?.class)"
        >
        <span
          v-if="showTitle"
          class="truncate text-sm font-semibold tracking-tight"
          :class="titleClass"
        >{{ title }}</span>
      </AppLink>
    </UiContextMenuTrigger>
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
  </UiContextMenu>

  <AppLink
    v-else
    to="/"
    data-slot="app-header-logo"
    class="flex shrink-0 items-center gap-2 rounded-md text-foreground outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
    :aria-label="title || undefined"
  >
    <img
      v-if="hasLogo && headerImages.light"
      :src="headerImages.light"
      :alt="alt"
      :class="cn('h-6 w-auto shrink-0 dark:hidden', appConfig.header?.logo?.class)"
    >
    <img
      v-if="hasLogo && headerImages.dark"
      :src="headerImages.dark"
      :alt="alt"
      :class="cn('hidden h-6 w-auto shrink-0 dark:block', appConfig.header?.logo?.class)"
    >
    <span
      v-if="showTitle"
      class="truncate text-sm font-semibold tracking-tight"
      :class="titleClass"
    >{{ title }}</span>
  </AppLink>
</template>

<script setup lang="ts">
import { cn } from '../../lib/utils';

const props = defineProps<{
  /** Always show the title, even on mobile (used inside the mobile menu). */
  alwaysShowTitle?: boolean;
}>();

const appConfig = useAppConfig();
const site = useSiteConfig();
const { hasLogo, showWordmark, headerImages, actions } = useLogoAssets();

const title = computed(() => appConfig.header?.title || site.name || '');
const alt = computed(() => appConfig.header?.logo?.alt || title.value);

// A wordmark already spells the name, so the title is hidden next to it.
// When no logo is configured, always show the title on mobile so the header keeps a brand.
const showTitle = computed(() => !showWordmark.value && appConfig.header?.showTitle !== false && !!title.value);
const titleClass = computed(() => (!hasLogo.value || props.alwaysShowTitle || appConfig.header?.showTitleInMobile) ? '' : 'max-md:hidden');
</script>
