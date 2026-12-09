<template>
  <component
    :is="to ? NuxtLink : 'div'"
    :to="link"
    :target="to ? resolvedTarget : undefined"
    :rel="to && resolvedTarget === '_blank' ? 'noopener noreferrer' : undefined"
    role="note"
    data-slot="callout"
    :data-color="tone"
    :class="cn(
      'group/callout relative my-6 flex gap-3 rounded-xl border px-4 py-3 text-sm leading-6 text-foreground',
      colors.surface,
      to && 'pr-10 transition-colors hover:bg-muted/70',
      props.class,
    )"
  >
    <Icon
      v-if="icon"
      :name="icon"
      :class="cn('mt-1 size-4 shrink-0', colors.icon)"
      aria-hidden="true"
    />
    <div class="min-w-0 flex-1 *:my-0! [&>*+*]:mt-2! [&_a]:underline [&_a]:underline-offset-4 [&_p]:leading-6">
      <p
        v-if="title || $slots.title"
        class="mb-1 font-medium"
      >
        <slot
          name="title"
          mdc-unwrap="p"
        >
          {{ title }}
        </slot>
      </p>
      <slot />
    </div>
    <Icon
      v-if="to && showLinkIcon"
      name="lucide:arrow-up-right"
      class="absolute top-3.5 right-3.5 size-4 text-muted-foreground transition-colors group-hover/callout:text-foreground"
      aria-hidden="true"
    />
  </component>
</template>

<script setup lang="ts">
import type { HTMLAttributes } from 'vue';
import type { ProseColor } from '../../utils/mdcSlots';
import { NuxtLink } from '#components';
import { cn } from '../../lib/utils';
import { proseColorClasses, resolveProseColor, useLocalizedLink } from '../../utils/mdcSlots';

const props = withDefaults(defineProps<{
  color?: ProseColor;
  icon?: string;
  title?: string;
  to?: string;
  target?: string;
  /** Shorthand for `target="_blank"`. */
  external?: boolean;
  showLinkIcon?: boolean;
  class?: HTMLAttributes['class'];
}>(), {
  color: 'neutral',
  showLinkIcon: true,
});

const tone = computed(() => resolveProseColor(props.color));
const colors = computed(() => proseColorClasses[tone.value]);
const link = useLocalizedLink(() => props.to);
const resolvedTarget = computed(() => props.target ?? (props.external ? '_blank' : undefined));
</script>
