<template>
  <aside
    data-slot="docs-aside-left"
    :aria-label="t('nav.label')"
    class="sticky top-(--docs-offset) h-[calc(100svh-var(--docs-offset))] w-52 shrink-0 xl:w-60"
  >
    <div
      ref="scroller"
      class="no-scrollbar h-full overflow-x-hidden overflow-y-auto overscroll-contain py-6 pr-2 lg:py-8"
    >
      <DocsAsideLeftTop />
      <!-- Below `lg` the aside is hidden, so its JS only hydrates on wide screens. -->
      <LazyDocsAsideLeftBody
        :key="asideKey"
        hydrate-on-media-query="(min-width: 64rem)"
        @hydrated="onHydrated"
      />
    </div>
  </aside>
</template>

<script setup lang="ts">
const route = useRoute();
const { t } = useShadcnDocsI18n();
const scroller = useTemplateRef<HTMLElement>('scroller');

// Server markup rendered for an earlier route must not be hydrated against a
// newer one, so until the body hydrates, a route change remounts it instead.
const asideKey = ref(route.path);
const isHydrated = ref(false);
watch(() => route.path, (path) => {
  if (!isHydrated.value) {
    asideKey.value = path;
  }
});

function revealActive() {
  const container = scroller.value;
  const active = container?.querySelector<HTMLElement>('[data-active]');
  if (!container || !active) {
    return;
  }
  const containerBox = container.getBoundingClientRect();
  const activeBox = active.getBoundingClientRect();
  if (activeBox.top < containerBox.top || activeBox.bottom > containerBox.bottom) {
    container.scrollTop += activeBox.top - containerBox.top - containerBox.height / 3;
  }
}

function onHydrated() {
  isHydrated.value = true;
  nextTick(revealActive);
}

watch(() => route.path, () => nextTick(revealActive), { flush: 'post' });
</script>
