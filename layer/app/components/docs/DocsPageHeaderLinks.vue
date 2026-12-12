<template>
  <UiButtonGroup data-slot="docs-page-header-links">
    <UiButton
      variant="secondary"
      size="sm"
      class="shadow-none"
      @click="copyPage"
    >
      <Icon :name="copied ? 'lucide:check' : 'lucide:copy'" />
      {{ t('docs.copy.page') }}
    </UiButton>
    <UiDropdownMenu @update:open="requested = true">
      <UiDropdownMenuTrigger as-child>
        <UiButton
          variant="secondary"
          size="icon-sm"
          class="shadow-none"
          :aria-label="t('docs.copy.more')"
        >
          <Icon name="lucide:chevron-down" />
        </UiButton>
      </UiDropdownMenuTrigger>
      <LazyDocsPageHeaderMenu
        v-if="requested"
        :raw-path="rawPath"
      />
    </UiDropdownMenu>
  </UiButtonGroup>
</template>

<script setup lang="ts">
import { joinURL } from 'ufo';
import { showToast } from '../../utils/toast';

const props = defineProps<{
  path: string;
}>();

const requested = ref(false);
const runtimeConfig = useRuntimeConfig();
const { t } = useShadcnDocsI18n();

const baseURL = runtimeConfig.app?.baseURL || '/';
const rawPrefix = (runtimeConfig.public.agentDiscovery as { rawPrefix?: string } | undefined)?.rawPrefix || '/raw';

const rawPath = computed(() => joinURL(baseURL, rawPrefix, `${props.path === '/' ? '/index' : props.path}.md`));

const copied = ref(false);
let resetTimer: ReturnType<typeof setTimeout> | undefined;

function markCopied() {
  copied.value = true;
  clearTimeout(resetTimer);
  resetTimer = setTimeout(() => {
    copied.value = false;
  }, 2000);
}

async function copyPage() {
  const markdown = $fetch<string>(rawPath.value, { responseType: 'text' });
  try {
    // Passing a promise keeps the click's user activation alive while the file downloads (Safari).
    if (typeof ClipboardItem !== 'undefined' && 'write' in navigator.clipboard) {
      await navigator.clipboard.write([
        new ClipboardItem({ 'text/plain': markdown.then(text => new Blob([text], { type: 'text/plain' })) }),
      ]);
    } else {
      await navigator.clipboard.writeText(await markdown);
    }
    markCopied();
    await showToast('success', t('docs.copy.copied'));
  } catch {
    await showToast('error', t('docs.copy.failed'));
  }
}

onBeforeUnmount(() => clearTimeout(resetTimer));
</script>
