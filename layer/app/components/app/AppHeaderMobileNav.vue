<template>
  <nav
    v-if="items.length"
    :aria-label="t('header.nav')"
    data-slot="app-header-mobile-nav"
  >
    <ul class="flex flex-col gap-0.5">
      <li
        v-for="(item, index) in items"
        :key="index"
      >
        <!-- Dropdown groups fold into one row so the page tree stays in view. -->
        <UiCollapsible
          v-if="item.links?.length"
          :open="isGroupOpen(index)"
          @update:open="value => setGroupOpen(index, value)"
        >
          <UiCollapsibleTrigger :class="cn(rowClass, 'cursor-pointer text-left hover:bg-accent hover:text-accent-foreground')">
            <AppIcon
              v-if="item.icon"
              :name="item.icon"
              class="size-4 shrink-0"
            />
            <span class="truncate">{{ item.title }}</span>
            <Icon
              name="lucide:chevron-right"
              class="ml-auto size-3.5 shrink-0 transition-transform duration-200"
              :class="isGroupOpen(index) && 'rotate-90'"
            />
          </UiCollapsibleTrigger>
          <UiCollapsibleContent class="overflow-hidden data-[state=closed]:animate-collapsible-up data-[state=open]:animate-collapsible-down">
            <ul class="mt-0.5 ml-3.5 flex flex-col gap-0.5 border-l pl-2.5">
              <li
                v-for="(link, linkIndex) in item.links"
                :key="linkIndex"
              >
                <AppLink
                  :to="link.to"
                  :target="link.target"
                  class="flex items-start gap-2 rounded-md px-2 py-1.5 text-[0.8rem] outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
                >
                  <AppIcon
                    v-if="link.icon"
                    :name="link.icon"
                    class="mt-0.5 size-4 shrink-0"
                  />
                  <span class="flex min-w-0 flex-col gap-0.5">
                    <span class="flex items-center gap-1 font-medium">
                      {{ link.title }}
                      <Icon
                        v-if="showArrow(link)"
                        name="lucide:arrow-up-right"
                        class="size-3 shrink-0 opacity-60"
                      />
                    </span>
                    <span
                      v-if="link.description"
                      class="text-xs leading-snug text-muted-foreground"
                    >{{ link.description }}</span>
                  </span>
                </AppLink>
              </li>
            </ul>
          </UiCollapsibleContent>
        </UiCollapsible>

        <AppLink
          v-else
          :to="item.to"
          :target="item.target"
          :class="cn(rowClass, 'hover:bg-accent hover:text-accent-foreground')"
        >
          <AppIcon
            v-if="item.icon"
            :name="item.icon"
            class="size-4 shrink-0"
          />
          <span class="truncate">{{ item.title }}</span>
          <Icon
            v-if="showArrow(item)"
            name="lucide:arrow-up-right"
            class="size-3 shrink-0 opacity-60"
          />
        </AppLink>
      </li>
    </ul>
  </nav>
</template>

<script setup lang="ts">
import type { HeaderNavItem } from '../../types';
import { cn } from '../../lib/utils';

const appConfig = useAppConfig();
const collapsedMap = useCollapsedMap();
const { t } = useShadcnDocsI18n();

const items = computed<HeaderNavItem[]>(() => appConfig.header?.nav ?? []);

const rowClass = 'flex h-8 w-full min-w-0 items-center gap-2 rounded-md px-2 text-[0.8rem] font-medium text-foreground outline-none transition-colors focus-visible:ring-3 focus-visible:ring-ring/50';

function groupKey(index: number) {
  return `header-nav:${index}`;
}

// Groups start closed; toggles are remembered.
function isGroupOpen(index: number) {
  return collapsedMap.isOpen(groupKey(index)) ?? false;
}

function setGroupOpen(index: number, open: boolean) {
  collapsedMap.setOpen(groupKey(index), open);
}

function showArrow(link: HeaderNavItem) {
  return link.showLinkIcon ?? link.target === '_blank';
}
</script>
