<template>
  <div
    v-if="links.length || iconLinks.length || backToTop"
    data-slot="docs-aside-right-bottom"
    class="flex flex-col gap-4"
  >
    <UiSeparator v-if="separated" />

    <div
      v-if="links.length"
      class="flex flex-col gap-2"
    >
      <p class="text-xs font-medium text-muted-foreground">
        {{ appConfig.toc?.bottom?.title || t('docs.links') }}
      </p>
      <ul class="flex flex-col gap-1">
        <li
          v-for="link in links"
          :key="link.to"
        >
          <AppLink
            :to="link.to"
            :target="link.target"
            class="group/link flex items-center gap-2 py-0.5 text-[0.8rem] text-muted-foreground transition-colors hover:text-foreground"
          >
            <Icon
              v-if="link.icon"
              :name="link.icon"
              class="size-4 shrink-0"
            />
            <span class="truncate">{{ link.label }}</span>
            <Icon
              v-if="link.target === '_blank'"
              name="lucide:arrow-up-right"
              class="size-3 shrink-0 opacity-0 transition-opacity group-hover/link:opacity-60"
            />
          </AppLink>
        </li>
      </ul>
    </div>

    <div
      v-if="iconLinks.length"
      class="-ml-2 flex flex-wrap items-center gap-0.5"
    >
      <UiButton
        v-for="link in iconLinks"
        :key="link.to"
        variant="ghost"
        size="icon-sm"
        :aria-label="link.label || link.icon"
        :title="link.label"
        as-child
      >
        <AppLink
          :to="link.to"
          :target="link.target"
        >
          <Icon :name="link.icon" />
        </AppLink>
      </UiButton>
    </div>

    <DocsBackToTop v-if="backToTop" />
  </div>
</template>

<script setup lang="ts">
withDefaults(defineProps<{
  /** Draw a separator above the block (when it follows the TOC). */
  separated?: boolean;
}>(), {
  separated: true,
});

const appConfig = useAppConfig();
const { t } = useShadcnDocsI18n();

const links = computed(() => appConfig.toc?.bottom?.links ?? []);
const iconLinks = computed(() => appConfig.toc?.bottom?.iconLinks ?? []);
const backToTop = computed(() => appConfig.prose?.backToTop !== false);
</script>
