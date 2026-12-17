<template>
  <div
    data-slot="showcase-banner"
    class="overflow-hidden rounded-lg border bg-background"
  >
    <AppBannerBar
      v-if="open"
      :content="content"
      :to="to"
      :target="target"
      :border="border"
      :show-close="showClose"
      @close="open = false"
    />
    <div
      v-else
      class="flex h-10 items-center justify-center border-b"
    >
      <UiButton
        variant="ghost"
        size="xs"
        @click="open = true"
      >
        <Icon name="lucide:rotate-ccw" />
        {{ restoreLabel }}
      </UiButton>
    </div>

    <!-- A stand-in for the header the banner sits above. -->
    <div
      class="flex h-14 items-center gap-3 px-4 sm:px-6"
      aria-hidden="true"
    >
      <UiSkeleton class="size-6 rounded-md" />
      <UiSkeleton class="h-4 w-24" />
      <UiSkeleton class="ml-auto h-8 w-40 max-sm:hidden" />
      <UiSkeleton class="size-8 rounded-md" />
    </div>
  </div>
</template>

<script setup lang="ts">
/**
 * Live preview of `AppBanner` for the docs. Renders `AppBannerBar` in place,
 * so it is not sticky and closing it only hides this preview.
 */
withDefaults(defineProps<{
  content: string;
  to?: string;
  target?: string;
  border?: boolean;
  showClose?: boolean;
  /** Label of the button that brings the banner back after closing it. */
  restoreLabel?: string;
}>(), {
  border: true,
  showClose: true,
  restoreLabel: 'Show banner',
});

const open = ref(true);
</script>
