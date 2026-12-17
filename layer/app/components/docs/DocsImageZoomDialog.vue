<template>
  <UiDialog v-model:open="open">
    <UiDialogContent class="w-auto max-w-[calc(100%-2rem)] p-2 sm:max-w-[min(64rem,calc(100%-4rem))]">
      <UiDialogTitle class="sr-only">
        {{ alt || t('prose.image.zoom') }}
      </UiDialogTitle>
      <UiDialogDescription class="sr-only">
        {{ t('prose.image.description') }}
      </UiDialogDescription>
      <NuxtImg
        :src="src"
        :alt="alt"
        class="max-h-[85svh] w-auto rounded-lg object-contain"
      />
    </UiDialogContent>
  </UiDialog>
</template>

<script setup lang="ts">
defineProps<{
  src: string;
  alt: string;
}>();

const open = defineModel<boolean>('open', { default: false });
const { t } = useShadcnDocsI18n();
</script>
