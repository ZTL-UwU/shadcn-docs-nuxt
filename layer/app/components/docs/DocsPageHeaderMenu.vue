<template>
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
</template>

<script setup lang="ts">
import { joinURL } from 'ufo';
import { showToast } from '../../utils/toast';

const props = defineProps<{
  rawPath: string;
}>();

const runtimeConfig = useRuntimeConfig();
const { t } = useShadcnDocsI18n();
const baseURL = runtimeConfig.app?.baseURL || '/';
const mcpRoute = (runtimeConfig.public.mcp as { route?: string } | undefined)?.route;
const markdownUrl = computed(() => `${window.location.origin}${props.rawPath}`);
const mcpUrl = computed(() => mcpRoute ? `${window.location.origin}${joinURL(baseURL, mcpRoute)}` : '');
const prompt = computed(() => t('docs.copy.prompt', { url: markdownUrl.value }));

async function copyText(text: string, message: string) {
  try {
    await navigator.clipboard.writeText(text);
    await showToast('success', message);
  } catch {
    await showToast('error', t('docs.copy.failed'));
  }
}
</script>
