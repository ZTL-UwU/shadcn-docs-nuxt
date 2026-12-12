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

<script lang="ts">
import type { MDCParserResult } from '@nuxtjs/mdc';

const serverCache = import.meta.server ? new Map<string, Promise<MDCParserResult>>() : undefined;

function hashMarkdown(value: string): string {
  let hash = 0x811C9DC5;
  for (let i = 0; i < value.length; i++) {
    hash ^= value.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return (hash >>> 0).toString(36);
}
</script>

<script setup lang="ts">
import type { HTMLAttributes } from 'vue';
import { parseInlineMarkdown } from '../../utils/inlineMarkdown';

const props = withDefaults(defineProps<{
  value: string;
  tag?: string | boolean;
  unwrap?: boolean | string;
  class?: HTMLAttributes['class'];
}>(), {
  tag: 'span',
  unwrap: 'p',
});

const key = computed(() => `shadcn-docs:inline-md:${hashMarkdown(props.value)}`);

const { data: parsed } = await useAsyncData<MDCParserResult>(
  key,
  async () => {
    const value = props.value;
    if (import.meta.server) {
      let pending = serverCache?.get(value);
      if (!pending) {
        pending = import('@nuxtjs/mdc/runtime').then(({ parseMarkdown }) =>
          parseMarkdown(value, {
            highlight: false,
            toc: false,
            contentHeading: false,
          }),
        );
        if (serverCache) {
          if (serverCache.size >= 256) {
            serverCache.clear();
          }
          serverCache.set(value, pending);
        }
      }
      return await pending;
    }
    return {
      body: parseInlineMarkdown(value),
      data: {},
    };
  },
  { watch: [() => props.value] },
);
</script>
