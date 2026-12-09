<template>
  <figure
    data-slot="playground"
    class="my-6 overflow-hidden rounded-xl border border-border bg-muted/40"
  >
    <figcaption class="flex h-10 items-center gap-2 border-b border-border pr-1.5 pl-4 text-[0.8125rem]">
      <Icon
        :name="provider === 'codesandbox' ? 'simple-icons:codesandbox' : 'simple-icons:stackblitz'"
        class="size-4 text-muted-foreground"
        aria-hidden="true"
      />
      <span class="min-w-0 flex-1 truncate font-medium">{{ title || t('prose.playground.title') }}</span>
      <UiButton
        as="a"
        :href="openUrl"
        target="_blank"
        rel="noopener noreferrer"
        variant="ghost"
        size="xs"
        class="text-muted-foreground"
      >
        {{ t('prose.playground.open', { provider: providerName }) }}
        <Icon
          name="lucide:arrow-up-right"
          aria-hidden="true"
        />
      </UiButton>
    </figcaption>
    <iframe
      :src="embedUrl"
      :title="title || t('prose.playground.title')"
      loading="lazy"
      class="block h-[32rem] w-full border-0 bg-background"
      allow="accelerometer; ambient-light-sensor; camera; encrypted-media; geolocation; gyroscope; hid; microphone; midi; payment; usb; vr; xr-spatial-tracking"
      sandbox="allow-forms allow-modals allow-popups allow-presentation allow-same-origin allow-scripts"
    />
  </figure>
</template>

<script setup lang="ts">
import { withQuery } from 'ufo';

const props = withDefaults(defineProps<{
  provider?: 'stackblitz' | 'codesandbox';
  /** GitHub repository (`owner/name`). Use either `repo` or `id`. */
  repo?: string;
  branch?: string;
  /** Directory inside the repository. */
  dir?: string;
  /** Project id on the provider. */
  id?: string;
  /** File opened in the editor. */
  file?: string;
  title?: string;
}>(), {
  provider: 'stackblitz',
  branch: 'main',
  dir: '',
});

const { t } = useShadcnDocsI18n();

const providerName = computed(() => props.provider === 'codesandbox' ? 'CodeSandbox' : 'StackBlitz');

const baseUrl = computed(() => {
  const dir = props.dir.replace(/^\/+|\/+$/g, '');
  if (props.provider === 'codesandbox') {
    if (props.id) {
      return `https://codesandbox.io/embed/${props.id}`;
    }
    return `https://codesandbox.io/p/sandbox/github/${props.repo}/tree/${props.branch}${dir ? `/${dir}` : ''}`;
  }
  if (props.id) {
    return `https://stackblitz.com/edit/${props.id}`;
  }
  return `https://stackblitz.com/github/${props.repo}/tree/${props.branch}${dir ? `/${dir}` : ''}`;
});

const embedUrl = computed(() => props.provider === 'codesandbox'
  ? withQuery(baseUrl.value, { embed: 1, file: props.file ? `/${props.file.replace(/^\//, '')}` : undefined })
  : withQuery(baseUrl.value, { embed: 1, file: props.file }));

const openUrl = computed(() => props.provider === 'codesandbox'
  ? withQuery(baseUrl.value, { file: props.file ? `/${props.file.replace(/^\//, '')}` : undefined })
  : withQuery(baseUrl.value, { file: props.file }));
</script>
