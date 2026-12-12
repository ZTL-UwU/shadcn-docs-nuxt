<template>
  <MDCRenderer
    v-if="parsed?.body"
    :body="parsed.body"
    :data="parsed.data"
    :tag="props.tag"
    :unwrap="props.unwrap"
    :class="props.class"
  />
</template>

<script setup lang="ts">
import type { MDCRoot } from '@nuxtjs/mdc';
import { parseInlineMarkdown } from '../../utils/inlineMarkdown';
import { cachedServerQuery } from '../../utils/serverCache';

interface InlineMarkdownResult {
  body: MDCRoot;
  data: Record<string, unknown>;
}

const props = withDefaults(defineProps<{
  value: string;
  tag?: string | boolean;
  unwrap?: boolean | string;
  class?: string | Record<string, unknown>;
}>(), {
  tag: 'span',
  unwrap: 'p',
});

function hashMarkdown(value: string): string {
  let hash = 0x811C9DC5;
  for (let i = 0; i < value.length; i++) {
    hash ^= value.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return (hash >>> 0).toString(36);
}

const key = computed(() => `shadcn-docs:inline-md:${hashMarkdown(props.value)}`);

const { data: parsed } = await useAsyncData<InlineMarkdownResult>(
  key,
  async () => {
    const value = props.value;
    if (import.meta.server) {
      return await cachedServerQuery<InlineMarkdownResult>(
        'inline-markdown',
        value,
        () => import('@nuxtjs/mdc/runtime').then(async ({ parseMarkdown }) => {
          const result = await parseMarkdown(value, {
            highlight: false,
            toc: false,
            contentHeading: false,
          });
          return { body: result.body, data: result.data };
        }),
        256,
      );
    }
    return {
      body: parseInlineMarkdown(value),
      data: {},
    };
  },
  { watch: [() => props.value] },
);
</script>
