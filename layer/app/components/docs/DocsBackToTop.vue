<template>
  <button
    type="button"
    data-slot="docs-back-to-top"
    class="flex w-fit items-center gap-2 rounded-md text-[0.8rem] text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
    @click="toTop"
  >
    <Icon
      name="lucide:circle-arrow-up"
      class="size-4"
    />
    {{ t('docs.backToTop') }}
  </button>
</template>

<script setup lang="ts">
const { t } = useShadcnDocsI18n();
const route = useRoute();
const router = useRouter();

function toTop() {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
  if (route.hash) {
    router.replace({ hash: '' });
  }
}
</script>
