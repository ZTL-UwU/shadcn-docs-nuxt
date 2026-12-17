<template>
  <UiButton
    v-if="variant === 'input'"
    variant="outline"
    data-slot="app-search-button"
    :aria-label="t('search.button')"
    :class="cn(
      'h-8 justify-start gap-2 bg-muted/50 pr-1.5 pl-2.5 font-normal text-muted-foreground shadow-none hover:bg-muted/80 hover:text-muted-foreground dark:bg-input/30',
      collapsible && 'max-md:size-8 max-md:justify-center max-md:border-transparent max-md:bg-transparent max-md:p-0 max-md:dark:bg-transparent',
      props.class,
    )"
    @pointerenter="onPointerEnter"
    @focus="warmUp"
    @click="setOpen(true)"
  >
    <span
      v-if="collapsible"
      class="flex md:hidden"
    >
      <Icon
        name="lucide:search"
        class="size-4"
      />
    </span>
    <span
      class="truncate"
      :class="collapsible && 'max-md:sr-only'"
    >{{ t('search.placeholder') }}</span>
    <UiKbdGroup
      class="ml-auto"
      :class="collapsible && 'max-md:hidden'"
    >
      <UiKbd class="border bg-background">
        {{ isApple ? '⌘' : 'Ctrl' }}
      </UiKbd>
      <UiKbd class="border bg-background">
        K
      </UiKbd>
    </UiKbdGroup>
  </UiButton>

  <UiButton
    v-else
    variant="ghost"
    size="icon"
    data-slot="app-search-button"
    :aria-label="t('search.button')"
    :title="t('search.button')"
    :class="props.class"
    @pointerenter="onPointerEnter"
    @focus="warmUp"
    @click="setOpen(true)"
  >
    <Icon
      name="lucide:search"
      class="size-4"
    />
  </UiButton>
</template>

<script setup lang="ts">
import type { HTMLAttributes } from 'vue';
import { cn } from '../../lib/utils';

const props = withDefaults(defineProps<{
  /** `input` looks like a text field with the shortcut hint, `button` is an icon button. */
  variant?: 'input' | 'button';
  /** Collapse the input variant to an icon button below the `md` breakpoint. */
  collapsible?: boolean;
  class?: HTMLAttributes['class'];
}>(), {
  variant: 'input',
  collapsible: true,
});

const { setOpen, warmUp } = useContentSearch();
const { t } = useShadcnDocsI18n();

function onPointerEnter(event: PointerEvent) {
  if (event.pointerType !== 'touch') {
    warmUp();
  }
}

// Rendered as ⌘ on the server; switched after hydration so markup never diverges.
const isApple = ref(true);
onMounted(() => {
  isApple.value = /mac|iphone|ipad|ipod/i.test(navigator.userAgent);
});
</script>
