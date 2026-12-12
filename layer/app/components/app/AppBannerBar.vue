<template>
  <div
    class="h-10 w-full bg-muted/60 text-sm text-foreground backdrop-blur supports-backdrop-filter:bg-muted/40"
    :class="{ 'border-b border-border': border }"
  >
    <div class="mx-auto flex h-full w-full max-w-(--container-max-width) items-center gap-2 px-4 sm:px-6 lg:px-8">
      <div
        class="flex-1"
        aria-hidden="true"
      />

      <AppLink
        v-if="to"
        :to="to"
        :target="target || undefined"
        class="group inline-flex min-w-0 items-center gap-1.5 font-medium underline-offset-4 hover:underline"
      >
        <AppInlineMarkdown
          :value="content"
          tag="span"
          unwrap="p"
          class="truncate"
        />
        <Icon
          name="lucide:arrow-right"
          class="size-3.5 shrink-0 transition-transform group-hover:translate-x-0.5"
        />
      </AppLink>
      <AppInlineMarkdown
        v-else
        :value="content"
        tag="span"
        unwrap="p"
        class="min-w-0 truncate font-medium [&_a]:underline [&_a]:underline-offset-4"
      />

      <div class="flex flex-1 justify-end">
        <UiButton
          v-if="showClose"
          variant="ghost"
          size="icon-xs"
          :aria-label="t('banner.close')"
          @click="emit('close')"
        >
          <Icon name="lucide:x" />
        </UiButton>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
/**
 * The banner's look without its behaviour: `AppBanner` adds the sticky
 * position, the dismissal cookie and the page offset. Keep `h-10` in sync
 * with `BANNER_HEIGHT` in `AppBanner`.
 */
withDefaults(defineProps<{
  /** Markdown, already resolved for the current locale. */
  content: string;
  to?: string;
  target?: string;
  border?: boolean;
  showClose?: boolean;
}>(), {
  border: true,
  showClose: true,
});

const emit = defineEmits<{
  close: [];
}>();

const { t } = useShadcnDocsI18n();
</script>
