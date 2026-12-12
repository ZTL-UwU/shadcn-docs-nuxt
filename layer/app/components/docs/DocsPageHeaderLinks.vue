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
    <UiDropdownMenu>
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
      <UiDropdownMenuContent
        align="end"
        class="w-56"
      >
        <UiDropdownMenuItem @select="copyText(markdownUrl, t('docs.copy.linkCopied'))">
          <Icon name="lucide:link" />
          {{ t('docs.copy.link') }}
        </UiDropdownMenuItem>
        <UiDropdownMenuItem as-child>
          <a
            :href="markdownUrl"
            target="_blank"
            rel="noopener"
          >
            <Icon name="simple-icons:markdown" />
            {{ t('docs.copy.view') }}
          </a>
        </UiDropdownMenuItem>
        <UiDropdownMenuItem as-child>
          <a
            :href="`https://chatgpt.com/?hints=search&q=${encodeURIComponent(prompt)}`"
            target="_blank"
            rel="noopener"
          >
            <Icon name="simple-icons:openai" />
            {{ t('docs.copy.gpt') }}
          </a>
        </UiDropdownMenuItem>
        <UiDropdownMenuItem as-child>
          <a
            :href="`https://claude.ai/new?q=${encodeURIComponent(prompt)}`"
            target="_blank"
            rel="noopener"
          >
            <Icon name="simple-icons:anthropic" />
            {{ t('docs.copy.claude') }}
          </a>
        </UiDropdownMenuItem>
        <template v-if="mcpUrl">
          <UiDropdownMenuSeparator />
          <UiDropdownMenuItem @select="copyText(mcpUrl, t('docs.copy.mcpCopied'))">
            <Icon name="lucide:plug" />
            {{ t('docs.copy.mcp') }}
          </UiDropdownMenuItem>
        </template>
      </UiDropdownMenuContent>
    </UiDropdownMenu>
  </UiButtonGroup>
</template>

<script setup lang="ts">
import { joinURL } from 'ufo';
import { showToast } from '../../utils/toast';

const props = defineProps<{
  path: string;
}>();

const runtimeConfig = useRuntimeConfig();
const { t } = useShadcnDocsI18n();

const baseURL = runtimeConfig.app?.baseURL || '/';
const mcpRoute = (runtimeConfig.public.mcp as { route?: string } | undefined)?.route;
const rawPrefix = (runtimeConfig.public.agentDiscovery as { rawPrefix?: string } | undefined)?.rawPrefix || '/raw';

const rawPath = computed(() => joinURL(baseURL, rawPrefix, `${props.path === '/' ? '/index' : props.path}.md`));

// Absolute URLs are only read inside the dropdown and click handlers, which
// run in the browser, so `window` never reaches the server render.
const origin = () => window.location.origin;
const markdownUrl = computed(() => `${origin()}${rawPath.value}`);
const mcpUrl = computed(() => mcpRoute ? `${origin()}${joinURL(baseURL, mcpRoute)}` : '');
const prompt = computed(() => t('docs.copy.prompt', { url: markdownUrl.value }));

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

async function copyText(text: string, message: string) {
  try {
    await navigator.clipboard.writeText(text);
    await showToast('success', message);
  } catch {
    await showToast('error', t('docs.copy.failed'));
  }
}

onBeforeUnmount(() => clearTimeout(resetTimer));
</script>
