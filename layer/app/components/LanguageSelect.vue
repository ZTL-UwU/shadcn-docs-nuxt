<template>
  <UiDropdownMenu
    v-if="isEnabled && locales.length > 1"
    @update:open="requested = true"
  >
    <UiDropdownMenuTrigger as-child>
      <UiButton
        variant="ghost"
        size="icon"
        :aria-label="t('language.choose')"
        :title="t('language.title')"
      >
        <Icon
          name="lucide:languages"
          class="size-4"
        />
      </UiButton>
    </UiDropdownMenuTrigger>
    <LazyLanguageSelectMenu v-if="requested" />
  </UiDropdownMenu>
</template>

<script setup lang="ts">
const requested = ref(false);
const { isEnabled, locales, t } = useShadcnDocsI18n();
</script>
