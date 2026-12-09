<template>
  <UiButton
    v-if="!forced"
    variant="ghost"
    size="icon"
    :aria-label="t('header.toggleColorMode')"
    :title="t('header.toggleColorMode')"
    @click="toggle"
  >
    <!--
      Both icons render on the server and the `.dark` class picks one, so there is
      no hydration flash. The wrappers carry the display utilities because Nuxt
      Icon's own (unlayered) `display` rule would beat them on the icon itself.
    -->
    <span class="flex dark:hidden">
      <Icon
        name="lucide:sun"
        class="size-4"
      />
    </span>
    <span class="hidden dark:flex">
      <Icon
        name="lucide:moon"
        class="size-4"
      />
    </span>
  </UiButton>
</template>

<script setup lang="ts">
const colorMode = useColorMode();
const { forced } = useShadcnDocsColorMode();
const { t } = useShadcnDocsI18n();

function toggle() {
  colorMode.preference = colorMode.value === 'dark' ? 'light' : 'dark';
}
</script>
