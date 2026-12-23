<template>
  <figure
    data-slot="playground"
    class="my-6 overflow-hidden rounded-xl border border-border bg-muted/40"
  >
    <figcaption class="flex h-10 items-center gap-2 border-b border-border pr-1.5 pl-4 text-[0.8125rem]">
      <Icon
        :name="providerIcon"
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

    <div
      v-if="!loaded || failed"
      data-slot="playground-fallback"
      class="flex min-h-64 flex-col items-center justify-center gap-4 bg-background px-6 py-12 text-center"
    >
      <div class="flex size-11 items-center justify-center rounded-xl border border-border bg-muted/50 text-foreground">
        <Icon
          :name="providerIcon"
          class="size-5"
          aria-hidden="true"
        />
      </div>
      <div class="max-w-md space-y-1">
        <p class="text-sm font-medium text-foreground">
          {{ title || t('prose.playground.title') }}
        </p>
        <p
          v-if="sourceLabel"
          class="font-mono text-xs text-muted-foreground"
        >
          {{ sourceLabel }}
        </p>
        <p class="text-xs text-muted-foreground">
          {{ failed ? t('prose.playground.fallbackHint', { provider: providerName }) : t('prose.playground.description', { provider: providerName }) }}
        </p>
      </div>
      <div class="flex flex-wrap items-center justify-center gap-2">
        <UiButton
          v-if="!failed"
          size="sm"
          @click="loadEmbed"
        >
          <Icon
            name="lucide:play"
            aria-hidden="true"
          />
          {{ t('prose.playground.load') }}
        </UiButton>
        <UiButton
          as="a"
          :href="openUrl"
          target="_blank"
          rel="noopener noreferrer"
          :variant="failed ? 'default' : 'outline'"
          size="sm"
        >
          {{ t('prose.playground.open', { provider: providerName }) }}
          <Icon
            name="lucide:arrow-up-right"
            aria-hidden="true"
          />
        </UiButton>
      </div>
    </div>

    <div
      v-else
      class="relative h-[32rem] w-full bg-background"
    >
      <div
        v-if="!ready"
        class="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-background text-xs text-muted-foreground"
      >
        <Icon
          name="lucide:loader-circle"
          class="size-5 animate-spin"
          aria-hidden="true"
        />
        <span>{{ t('prose.playground.loading', { provider: providerName }) }}</span>
      </div>
      <!-- Client-only so `@load` is bound before the frame starts loading. -->
      <ClientOnly>
        <iframe
          :src="embedUrl"
          :title="title || t('prose.playground.title')"
          loading="lazy"
          class="block size-full border-0 bg-background"
          allow="accelerometer; ambient-light-sensor; camera; encrypted-media; geolocation; gyroscope; hid; microphone; midi; payment; usb; vr; xr-spatial-tracking"
          sandbox="allow-forms allow-modals allow-popups allow-presentation allow-same-origin allow-scripts"
          @load="ready = true"
          @error="failed = true"
        />
      </ClientOnly>
    </div>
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
  /** Mount the embed right away. Set to `false` to wait for the reader to click. */
  autoload?: boolean;
}>(), {
  provider: 'stackblitz',
  branch: 'main',
  dir: '',
  autoload: true,
});

const { t } = useShadcnDocsI18n();

const loaded = ref(props.autoload);
const ready = ref(false);
// CodeSandbox answers GitHub repositories with a bot check that refuses to be
// framed. Only sandboxes with an `id` can be embedded; the rest get the link.
const embeddable = computed(() => props.provider !== 'codesandbox' || !!props.id);
const failed = ref(!embeddable.value);

const providerName = computed(() => props.provider === 'codesandbox' ? 'CodeSandbox' : 'StackBlitz');
const providerIcon = computed(() => props.provider === 'codesandbox' ? 'simple-icons:codesandbox' : 'simple-icons:stackblitz');

const sourceLabel = computed(() => {
  const parts: string[] = [];
  if (props.id) {
    parts.push(props.id);
  } else if (props.repo) {
    const dir = props.dir.replace(/^\/+|\/+$/g, '');
    parts.push(dir ? `${props.repo}/${dir}` : props.repo);
  }
  if (props.file) {
    parts.push(props.file);
  }
  return parts.join(' · ');
});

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
  ? withQuery(baseUrl.value.replace('/embed/', '/s/'), { file: props.file ? `/${props.file.replace(/^\//, '')}` : undefined })
  : withQuery(baseUrl.value, { file: props.file }));

function loadEmbed() {
  failed.value = false;
  ready.value = false;
  loaded.value = true;
}
</script>
