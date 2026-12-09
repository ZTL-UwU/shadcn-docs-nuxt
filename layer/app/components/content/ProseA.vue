<template>
  <AppLink
    :to="href"
    :target="target"
    data-slot="prose-a"
    class="rounded-[0.125em] font-medium underline decoration-current/30 transition-colors outline-none hover:decoration-current focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
  >
    <slot />
    <Icon
      v-if="isExternal"
      name="lucide:arrow-up-right"
      class="ml-0.5 inline-block size-3.5 align-text-top text-muted-foreground"
      aria-hidden="true"
    />
  </AppLink>
</template>

<script setup lang="ts">
const props = defineProps<{
  href?: string;
  target?: string | null;
}>();

const isExternal = computed(() => isExternalLink(props.href));
</script>
