<template>
  <NuxtLink
    :to="resolved"
    :target="target"
    :external="isExternal || undefined"
    :rel="isExternal && target === '_blank' ? 'noopener noreferrer' : undefined"
  >
    <slot />
  </NuxtLink>
</template>

<script setup lang="ts">
import type { RouteLocationRaw } from 'vue-router';

const props = defineProps<{
  to?: RouteLocationRaw;
  target?: string | null;
}>();

const { isEnabled, locales, localePath } = useShadcnDocsI18n();

const isExternal = computed(() => typeof props.to === 'string' && /^(?:[a-z][a-z\d+\-.]*:|\/\/)/i.test(props.to));

/**
 * Internal string paths without a locale prefix (`/guide`) are localized,
 * paths that already carry one (content paths like `/zh-cn/guide`) are kept.
 */
const resolved = computed(() => {
  const to = props.to;
  if (typeof to !== 'string' || !to.startsWith('/') || isExternal.value || !isEnabled.value) {
    return to;
  }
  const firstSegment = to.split(/[/?#]/)[1]?.toLowerCase();
  if (firstSegment && locales.some(locale => locale.code === firstSegment)) {
    return to;
  }
  return localePath(to);
});
</script>
