<template>
  <NuxtLink
    :to="resolved"
    :target="target"
    :external="isExternal || undefined"
    :prefetch="resolvedPrefetch"
    :rel="resolvedRel"
  >
    <slot />
  </NuxtLink>
</template>

<script setup lang="ts">
import type { RouteLocationRaw } from 'vue-router';

const props = withDefaults(defineProps<{
  to?: RouteLocationRaw;
  target?: string | null;
  prefetch?: boolean;
  rel?: string;
}>(), {
  // Vue casts an absent boolean prop to `false`, which would turn prefetching off.
  prefetch: undefined,
});

const isExternal = computed(() => isExternalLink(props.to));
const isHash = computed(() => typeof props.to === 'string' && props.to.startsWith('#'));
const resolved = useLocalizedLink(() => props.to);
const resolvedPrefetch = computed(() => props.prefetch ?? (isHash.value || isExternal.value ? false : undefined));
const resolvedRel = computed(() => props.rel ?? (props.target === '_blank' ? 'noopener noreferrer' : undefined));
</script>
