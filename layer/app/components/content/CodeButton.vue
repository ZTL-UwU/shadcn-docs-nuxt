<template>
  <UiButton
    type="button"
    :variant="variant"
    data-slot="code-button"
    class="my-1 mr-2 max-w-full justify-start font-mono text-[0.8125rem]"
    :style="width ? { width: /^\d+$/.test(String(width)) ? `${width}px` : String(width) } : undefined"
    :aria-label="`${t('code.copy')}: ${code}`"
    @click="copyCode"
  >
    <Icon
      v-if="icon"
      :name="icon"
      class="size-4 shrink-0 opacity-70"
      aria-hidden="true"
    />
    <span class="min-w-0 flex-1 truncate text-left">{{ code }}</span>
    <Icon
      :name="copied ? 'lucide:check' : copyIcon"
      class="ml-2 size-3.5 shrink-0 opacity-70"
      aria-hidden="true"
    />
  </UiButton>
</template>

<script setup lang="ts">
import { showToast } from '../../utils/toast';

/** A one-line command that copies itself on click. */
const props = withDefaults(defineProps<{
  code: string;
  icon?: string;
  copyIcon?: string;
  variant?: 'default' | 'outline' | 'secondary' | 'ghost' | 'destructive';
  width?: number | string;
}>(), {
  copyIcon: 'lucide:copy',
  variant: 'outline',
});

const appConfig = useAppConfig();
const { t } = useShadcnDocsI18n();
const { copy, copied } = useClipboard({ legacy: true, copiedDuring: 2000 });

async function copyCode() {
  await copy(props.code);
  if (appConfig.prose?.codeCopyToast) {
    await showToast('success', t('code.copied'));
  }
}
</script>
