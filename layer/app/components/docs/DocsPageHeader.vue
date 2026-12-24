<template>
  <header
    data-slot="docs-page-header"
    class="flex flex-col gap-3"
  >
    <slot name="headline">
      <DocsBreadcrumb
        v-if="showBreadcrumb"
        :path="page.path"
      />
      <p
        v-else-if="headline"
        class="text-sm font-medium text-muted-foreground"
      >
        {{ headline }}
      </p>
    </slot>

    <div class="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
      <component
        :is="titleAs"
        class="scroll-m-24 text-3xl font-semibold tracking-tight text-balance text-foreground"
      >
        {{ page.title }}
      </component>
      <div
        v-if="$slots.links || page.links?.length"
        class="flex shrink-0 flex-wrap items-center gap-2 sm:pt-1"
      >
        <UiButton
          v-for="(link, index) in page.links"
          :key="index"
          variant="outline"
          size="sm"
          class="shadow-none"
          as-child
        >
          <AppLink
            :to="link.to"
            :target="link.target"
          >
            <AppIcon
              v-if="link.icon"
              :name="link.icon"
            />
            {{ link.label }}
          </AppLink>
        </UiButton>
        <slot name="links" />
      </div>
    </div>

    <p
      v-if="page.description"
      class="text-base text-pretty text-muted-foreground"
    >
      {{ page.description }}
    </p>

    <div
      v-if="page.badges?.length"
      class="flex flex-wrap items-center gap-2"
    >
      <template
        v-for="(badge, index) in page.badges"
        :key="index"
      >
        <AppLink
          v-if="badge.to"
          :to="badge.to"
          :target="badge.target"
          class="rounded-4xl outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          <DocsBadge
            :badge="{ ...badge, size: badge.size ?? 'md', icon: badge.icon ?? 'lucide:arrow-up-right' }"
          />
        </AppLink>
        <DocsBadge
          v-else
          :badge="{ ...badge, size: badge.size ?? 'md' }"
        />
      </template>
    </div>

    <LazyAppAuthors
      v-if="page.authors?.length"
      :authors="page.authors"
      show-username
      size="default"
      class="gap-x-6 gap-y-3 pt-1"
    />
  </header>
</template>

<script setup lang="ts">
import type { DocsPageBase } from '../../types';
import { findPageHeadline } from '@nuxt/content/utils';

const props = withDefaults(defineProps<{
  page: DocsPageBase;
  /** Element for the title; previews embedded in another page use `h2`. */
  titleAs?: 'h1' | 'h2';
}>(), {
  titleAs: 'h1',
});

const appConfig = useAppConfig();
const navigation = useNavigationTree();

const showBreadcrumb = computed(() => appConfig.prose?.breadcrumb !== false && props.page.breadcrumb !== false);
const headline = computed(() => findPageHeadline(navigation.value ?? undefined, props.page.path, { indexAsChild: true }));
</script>
