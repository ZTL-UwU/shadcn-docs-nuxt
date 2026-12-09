<template>
  <UiPopover v-if="customizable">
    <UiPopoverTrigger as-child>
      <UiButton
        variant="ghost"
        size="icon-sm"
        :aria-label="t('theme.open')"
        :title="t('theme.open')"
        data-slot="theme-popover-trigger"
      >
        <Icon name="lucide:palette" />
      </UiButton>
    </UiPopoverTrigger>
    <UiPopoverContent
      align="end"
      :collision-padding="16"
      class="w-80 p-4"
    >
      <LazyThemeCustomizer />
    </UiPopoverContent>
  </UiPopover>
</template>

<script setup lang="ts">
const { t } = useShadcnDocsI18n();
const { customizable } = useThemes();
</script>
