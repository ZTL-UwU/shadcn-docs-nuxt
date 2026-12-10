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
            <Icon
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

    <ul
      v-if="page.authors?.length"
      class="flex flex-wrap items-center gap-x-6 gap-y-3 pt-1"
    >
      <li
        v-for="author in page.authors"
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
  </header>
</template>

<script setup lang="ts">
import type { DocsPageBase } from '../../types';
import { findPageHeadline } from '@nuxt/content/utils';
import AppLink from '../app/AppLink.vue';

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

function initials(name: string): string {
  return name.split(/\s+/).filter(Boolean).slice(0, 2).map(part => part[0]!.toUpperCase()).join('');
}
</script>
