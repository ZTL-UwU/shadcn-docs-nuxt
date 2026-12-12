<template>
  <UiDropdownMenuContent
    align="end"
    class="w-44"
  >
    <UiDropdownMenuLabel class="text-xs text-muted-foreground">
      {{ t('language.title') }}
    </UiDropdownMenuLabel>
    <UiDropdownMenuItem
      v-for="item in locales"
      :key="item.code"
      as-child
    >
      <NuxtLink
        :to="switchLocalePath(item.code) || '/'"
        :hreflang="item.language || item.code"
        :lang="item.language || item.code"
        :aria-current="item.code === locale ? 'true' : undefined"
      >
        <span class="flex-1">{{ item.name || item.code }}</span>
        <Icon
          v-if="item.code === locale"
          name="lucide:check"
        />
      </NuxtLink>
    </UiDropdownMenuItem>
  </UiDropdownMenuContent>
</template>

<script setup lang="ts">
const { locale, locales, switchLocalePath, t } = useShadcnDocsI18n();
</script>
