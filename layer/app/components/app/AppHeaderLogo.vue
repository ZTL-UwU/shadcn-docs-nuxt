<template>
  <DefineLogo>
    <AppLink
      v-bind="$attrs"
      to="/"
      data-slot="app-header-logo"
      class="flex min-w-0 items-center gap-2 lg:shrink-0 rounded-md text-foreground outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
      :aria-label="(showTitle ? title : alt) || undefined"
    >
      <img
        v-if="headerImages.light"
        :src="headerImages.light"
        :alt="showTitle ? '' : alt"
        :class="cn('h-6 w-auto shrink-0 dark:hidden', appConfig.header?.logo?.class)"
      >
      <img
        v-if="headerImages.dark"
        :src="headerImages.dark"
        :alt="showTitle ? '' : alt"
        :class="cn('hidden h-6 w-auto shrink-0 dark:block', appConfig.header?.logo?.class)"
      >
      <span
        v-if="showTitle"
        class="truncate text-sm font-semibold tracking-tight"
        :class="titleClass"
      >{{ title }}</span>
    </AppLink>
  </DefineLogo>

  <UiContextMenu
    v-if="actions.length"
    @update:open="requested = true"
  >
    <UiContextMenuTrigger as-child>
      <ReuseLogo />
    </UiContextMenuTrigger>
    <LazyAppHeaderLogoMenu
      v-if="requested"
      :actions="actions"
    />
  </UiContextMenu>
  <ReuseLogo v-else />
</template>

<script setup lang="ts">
import { createReusableTemplate } from '@vueuse/core';
import { cn } from '../../lib/utils';

defineOptions({ inheritAttrs: false });

const props = defineProps<{
  /** Always show the title, even on mobile (used inside the mobile menu). */
  alwaysShowTitle?: boolean;
}>();

const [DefineLogo, ReuseLogo] = createReusableTemplate();
const requested = ref(false);
const appConfig = useAppConfig();
const site = useSiteConfig();
const { showWordmark, headerImages, actions } = useLogoAssets();

const title = computed(() => appConfig.header?.title || site.name || '');
const alt = computed(() => appConfig.header?.logo?.alt || title.value);

// A wordmark already spells the name, so the title is hidden next to it.
// When no logo is configured, always show the title on mobile so the header keeps a brand.
const showTitle = computed(() => !showWordmark.value && appConfig.header?.showTitle !== false && !!title.value);
const titleClass = computed(() => (!headerImages.value.light || props.alwaysShowTitle || appConfig.header?.showTitleInMobile) ? '' : 'max-md:hidden');
</script>
