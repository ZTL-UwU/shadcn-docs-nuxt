<template>
  <NuxtLink
    :to="to"
    :target="target"
    :prefetch="isHash ? false : undefined"
    :rel="target === '_blank' ? 'noopener noreferrer' : undefined"
    data-slot="prose-a"
    class="font-medium text-foreground underline decoration-foreground/30 underline-offset-4 transition-colors hover:decoration-foreground"
  >
    <slot />
    <Icon
      v-if="isExternal"
      name="lucide:arrow-up-right"
      class="ml-0.5 inline-block size-3.5 align-text-top text-muted-foreground"
      aria-hidden="true"
    />
  </NuxtLink>
</template>

<script setup lang="ts">
import { isExternalLink, useLocalizedLink } from '../../utils/mdcSlots';

const props = defineProps<{
  href?: string;
  target?: string | null;
}>();

const isExternal = computed(() => isExternalLink(props.href));
const isHash = computed(() => !!props.href?.startsWith('#'));
const to = useLocalizedLink(() => props.href);
</script>
