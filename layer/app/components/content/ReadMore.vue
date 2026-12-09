<template>
  <Callout
    :icon="icon"
    :to="href"
    :target="resolvedTarget"
    data-slot="read-more"
  >
    {{ t('prose.readMore') }} <span class="font-semibold">{{ label }}</span>
  </Callout>
</template>

<script setup lang="ts">
import type { ContentNavigationItem } from '@nuxt/content';
import type { Ref } from 'vue';
import { isExternalLink, useLocalizedLink } from '../../utils/mdcSlots';
import { findPageBreadcrumbs } from '../../utils/navigation';

const props = withDefaults(defineProps<{
  to: string;
  /** Link text. Internal links default to the page title from the navigation. */
  title?: string;
  icon?: string;
  target?: string;
}>(), {
  icon: 'lucide:bookmark',
});

const { t } = useShadcnDocsI18n();
const navigation = inject<Ref<ContentNavigationItem[] | null | undefined> | undefined>('navigation', undefined);

const isExternal = computed(() => isExternalLink(props.to));
const href = useLocalizedLink(() => props.to);
const resolvedTarget = computed(() => props.target ?? (isExternal.value ? '_blank' : undefined));

const label = computed(() => {
  if (props.title) {
    return props.title;
  }
  if (isExternal.value) {
    return props.to.replace(/^(?:https?:)?\/\//, '').replace(/\/$/, '');
  }
  const path = (href.value ?? '').split('#')[0]!.replace(/\/$/, '') || '/';
  const trail = findPageBreadcrumbs(navigation?.value ?? undefined, path);
  return trail?.map(item => item.title).join(' › ') || props.to;
});
</script>
