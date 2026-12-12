<template>
  <!--
    The blur sits on a layer (`before`) that reaches up behind the banner and
    header, which drop their own blur while this bar is on the page. Two stacked
    blurs would each sample only what is under them and split at the seam. The
    tint (`after`) is a layer above the blur, since the blur covers the bar's own
    background.
  -->
  <UiCollapsible
    v-if="links.length"
    v-model:open="open"
    data-slot="docs-aside-mobile-bar"
    class="sticky top-(--docs-offset) z-30 -mx-4 border-b sm:-mx-6 lg:hidden before:pointer-events-none before:absolute before:inset-x-0 before:-top-(--docs-offset) before:bottom-0 before:-z-20 before:backdrop-blur after:pointer-events-none after:absolute after:inset-0 after:-z-10 after:bg-background/95 supports-backdrop-filter:after:bg-background/80"
  >
    <UiCollapsibleTrigger class="flex h-(--docs-mobile-bar-height) w-full cursor-pointer items-center gap-2 px-4 text-left text-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/50 sm:px-6">
      <Icon
        name="lucide:text-align-start"
        class="size-4 shrink-0 text-muted-foreground"
      />
      <span class="shrink-0 font-medium">{{ title }}</span>
      <template v-if="activeText">
        <Icon
          name="lucide:chevron-right"
          class="size-3.5 shrink-0 text-muted-foreground"
        />
        <span class="truncate text-muted-foreground">{{ activeText }}</span>
      </template>
      <Icon
        name="lucide:chevron-down"
        class="ml-auto size-4 shrink-0 text-muted-foreground transition-transform duration-200"
        :class="open && 'rotate-180'"
      />
    </UiCollapsibleTrigger>
    <UiCollapsibleContent class="overflow-hidden data-[state=closed]:animate-collapsible-up data-[state=open]:animate-collapsible-down">
      <div class="max-h-[60svh] overflow-y-auto overscroll-contain px-4 pt-1 pb-4 sm:px-6">
        <DocsToc
          :links="links"
          hide-title
          no-progress
          @navigate="open = false"
        />
        <DocsAsideRightBottom class="mt-4" />
      </div>
    </UiCollapsibleContent>
  </UiCollapsible>
</template>

<script setup lang="ts">
import type { TocLink } from '@nuxt/content';

const props = defineProps<{
  links: TocLink[];
}>();

const appConfig = useAppConfig();
const route = useRoute();
const { t } = useShadcnDocsI18n();

const open = ref(false);
const title = computed(() => appConfig.toc?.title || t('docs.toc'));

// The trigger names the current section, so it tracks headings even while the panel is closed.
const flatIds = computed(() => flattenIds(props.links));
const { activeId } = useScrollspy(flatIds);
const activeText = computed(() => findText(props.links, activeId.value));

function flattenIds(links: TocLink[] = []): string[] {
  return links.flatMap(link => [link.id, ...flattenIds(link.children)]);
}

function findText(links: TocLink[] = [], id?: string): string | undefined {
  if (!id) {
    return undefined;
  }
  for (const link of links) {
    if (link.id === id) {
      return link.text;
    }
    const nested = findText(link.children, id);
    if (nested) {
      return nested;
    }
  }
  return undefined;
}

watch(() => route.path, () => {
  open.value = false;
});
</script>
