<template>
  <nav
    v-if="items.length"
    :aria-label="t('header.nav')"
    data-slot="app-header-nav"
    class="flex items-center gap-0.5"
  >
    <template
      v-for="(item, index) in items"
      :key="index"
    >
      <UiDropdownMenu
        v-if="item.links?.length"
        @update:open="requestedMenus.add(index)"
      >
        <UiDropdownMenuTrigger as-child>
          <UiButton
            variant="ghost"
            size="sm"
            class="gap-1 text-sm font-medium"
            :class="isActive(item) ? 'text-foreground' : 'text-muted-foreground'"
          >
            {{ item.title }}
            <Icon
              name="lucide:chevron-down"
              class="size-3.5 opacity-60"
            />
          </UiButton>
        </UiDropdownMenuTrigger>
        <LazyAppHeaderNavMenu
          v-if="requestedMenus.has(index)"
          :links="item.links"
        />
      </UiDropdownMenu>

      <UiButton
        v-else
        variant="ghost"
        size="sm"
        class="text-sm font-medium"
        :class="isActive(item) ? 'text-foreground' : 'text-muted-foreground'"
        as-child
      >
        <AppLink
          :to="item.to"
          :target="item.target"
        >
          <AppIcon
            v-if="item.icon"
            :name="item.icon"
          />
          {{ item.title }}
          <Icon
            v-if="item.showLinkIcon ?? item.target === '_blank'"
            name="lucide:arrow-up-right"
            class="size-3 opacity-60"
          />
        </AppLink>
      </UiButton>
    </template>
  </nav>
</template>

<script setup lang="ts">
import type { HeaderNavItem } from '../../types';
import { isPathWithin } from '../../utils/navigation';

const requestedMenus = reactive(new Set<number>());
const appConfig = useAppConfig();
const route = useRoute();
const { t, localePath } = useShadcnDocsI18n();

const items = computed<HeaderNavItem[]>(() => appConfig.header?.nav ?? []);

function isActive(item: HeaderNavItem): boolean {
  const targets = [item.to, ...(item.links?.map(link => link.to) ?? [])]
    .filter((to): to is string => typeof to === 'string' && to.startsWith('/') && to !== '/');
  return targets.some(to => isPathWithin(route.path, localePath(to)));
}
</script>
