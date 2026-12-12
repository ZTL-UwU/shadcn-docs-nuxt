<template>
  <UiPopover
    v-if="customizable"
    @update:open="requested = true"
  >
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
    <LazyThemePopoverContent v-if="requested" />
  </UiPopover>
</template>

<script setup lang="ts">
const requested = ref(false);
const { t } = useShadcnDocsI18n();
const { customizable } = useThemes();
</script>
