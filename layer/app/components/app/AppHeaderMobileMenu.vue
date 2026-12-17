<template>
  <UiButton
    ref="trigger"
    variant="ghost"
    size="icon"
    data-slot="app-header-mobile-toggle"
    aria-haspopup="dialog"
    :aria-expanded="open"
    :aria-label="t('header.menu')"
    :class="props.class"
    @click="toggle"
  >
    <IconMenuToggle :open="open" />
  </UiButton>
  <!-- The sheet (and its copy of the navigation) loads on first open. -->
  <LazyAppHeaderMobileSheet
    v-if="requested"
    v-model:open="open"
    @close-focus="focusTrigger"
  />
</template>

<script setup lang="ts">
import type { HTMLAttributes } from 'vue';

const props = defineProps<{
  class?: HTMLAttributes['class'];
}>();

const route = useRoute();
const { t } = useShadcnDocsI18n();

const open = ref(false);
const requested = ref(false);
const trigger = useTemplateRef<{ $el: HTMLElement }>('trigger');

function toggle() {
  requested.value = true;
  open.value = !open.value;
}

function focusTrigger() {
  trigger.value?.$el?.focus();
}

watch(() => route.fullPath, () => {
  open.value = false;
});
</script>
