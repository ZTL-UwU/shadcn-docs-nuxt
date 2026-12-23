<template>
  <span
    data-slot="color-mode-image"
    class="contents"
  >
    <NuxtImg
      :src="lightSrc"
      :alt="alt"
      :width="width"
      :height="height"
      :class="cn('h-auto max-w-full dark:hidden', flow, props.class)"
    />
    <NuxtImg
      :src="darkSrc"
      :alt="alt"
      :width="width"
      :height="height"
      :class="cn('hidden h-auto max-w-full dark:block', flow, props.class)"
    />
  </span>
</template>

<script setup lang="ts">
import type { HTMLAttributes } from 'vue';
import { cn } from '../../lib/utils';
import { warnDeprecated } from '../../utils/mdcSlots';

/**
 * Shows `light` or `dark` by color mode with CSS only, so the server render
 * is already correct and nothing flashes on load.
 */
const props = defineProps<{
  light?: string;
  dark?: string;
  /** v1 names for `light` and `dark`. */
  srcLight?: string;
  srcDark?: string;
  alt?: string;
  width?: string | number;
  height?: string | number;
  class?: HTMLAttributes['class'];
}>();

if (props.srcLight || props.srcDark) {
  warnDeprecated('color-mode-image-src', '`srcLight`/`srcDark` on `::color-mode-image` are deprecated. Use `light` and `dark` instead.');
}

// The block spacing of `proseFlow`, read from the wrapper's position because the wrapper has no box of its own.
const flow = '[:not(:first-child)>&]:mt-[1.25em] [:is(h1,h2,h3,h4,h5,h6)+*:not(:first-child)>&]:mt-[1em]';

const lightSrc = computed(() => props.light ?? props.srcLight ?? props.dark ?? props.srcDark);
const darkSrc = computed(() => props.dark ?? props.srcDark ?? lightSrc.value);
</script>
