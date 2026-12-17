<template>
  <UiKbd
    data-slot="prose-kbd"
    :class="cn(
      'mx-0.5 align-middle font-mono',
      size === 'xs' && 'h-4 min-w-4 px-0.5 text-[0.625rem]',
      size === 'md' && 'h-6 min-w-6 px-1.5 text-sm',
      props.class,
    )"
  >
    <slot mdc-unwrap="p">
      {{ display }}
    </slot>
  </UiKbd>
</template>

<script setup lang="ts">
/**
 * `:kbd{value}`. `kbd` is a native tag, so nuxt.config maps it to this
 * component (the way Nuxt UI maps it to `ProseKbd`).
 */
import type { HTMLAttributes } from 'vue';
import { cn } from '../../lib/utils';

const props = withDefaults(defineProps<{
  /** Key name. `meta`, `ctrl`, `alt`, `shift`, `enter`… render as the platform symbol. */
  value?: string;
  size?: 'xs' | 'sm' | 'md';
  class?: HTMLAttributes['class'];
}>(), {
  size: 'sm',
});

const macKeys: Record<string, string> = {
  meta: '⌘',
  command: '⌘',
  cmd: '⌘',
  ctrl: '⌃',
  control: '⌃',
  alt: '⌥',
  option: '⌥',
  shift: '⇧',
};

const otherKeys: Record<string, string> = {
  meta: 'Ctrl',
  command: 'Ctrl',
  cmd: 'Ctrl',
  ctrl: 'Ctrl',
  control: 'Ctrl',
  alt: 'Alt',
  option: 'Alt',
  shift: 'Shift',
};

const sharedKeys: Record<string, string> = {
  enter: '↵',
  return: '↵',
  escape: 'Esc',
  esc: 'Esc',
  tab: '⇥',
  backspace: '⌫',
  delete: '⌦',
  space: '␣',
  arrowup: '↑',
  up: '↑',
  arrowdown: '↓',
  down: '↓',
  arrowleft: '←',
  left: '←',
  arrowright: '→',
  right: '→',
};

// The server cannot know the platform: render the non-Mac labels first and
// switch after mount so hydration always matches.
const isMac = ref(false);
onMounted(() => {
  isMac.value = /Mac|iPhone|iPad|iPod/i.test(navigator.userAgent);
});

const display = computed(() => {
  const value = props.value ?? '';
  const key = value.toLowerCase();
  return (isMac.value ? macKeys[key] : otherKeys[key]) ?? sharedKeys[key] ?? value;
});
</script>
