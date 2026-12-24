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

const props = defineProps<{
  path: string;
}>();

const requested = ref(false);
const runtimeConfig = useRuntimeConfig();
const { t } = useShadcnDocsI18n();
const { copy, copied } = useCopy();

const baseURL = runtimeConfig.app?.baseURL || '/';
const rawPrefix = (runtimeConfig.public.agentDiscovery as { rawPrefix?: string } | undefined)?.rawPrefix || '/raw';

const rawPath = computed(() => joinURL(baseURL, rawPrefix, `${props.path === '/' ? '/index' : props.path}.md`));

function copyPage() {
  return copy($fetch<string>(rawPath.value, { responseType: 'text' }), {
    success: t('docs.copy.copied'),
    error: t('docs.copy.failed'),
  });
}
</script>
