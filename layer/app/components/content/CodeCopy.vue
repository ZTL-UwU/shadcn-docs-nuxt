<template>
  <UiButton
    type="button"
    variant="ghost"
    size="icon-sm"
    data-slot="code-copy"
    :class="cn('size-7 text-muted-foreground hover:text-foreground', props.class)"
    :aria-label="copied ? t('code.copied') : t('code.copy')"
    :title="copied ? t('code.copied') : t('code.copy')"
    @click="copyCode"
  >
    <Icon
      :name="copied ? 'lucide:check' : 'lucide:copy'"
      class="size-3.5"
    />
  </UiButton>
</template>

<script setup lang="ts">
import type { HTMLAttributes } from 'vue';
import { cn } from '../../lib/utils';
import { stripCodeNotations } from '../../utils/mdcSlots';
import { showToast } from '../../utils/toast';

const props = defineProps<{
  code?: string;
  class?: HTMLAttributes['class'];
}>();

const appConfig = useAppConfig();
const { t } = useShadcnDocsI18n();
const { copy, copied } = useClipboard({ legacy: true, copiedDuring: 2000 });

async function copyCode() {
  await copy(stripCodeNotations(props.code ?? '').trimEnd());
  if (appConfig.prose?.codeCopyToast) {
    await showToast('success', t('code.copied'));
  }
}
</script>
