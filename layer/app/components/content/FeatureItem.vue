<template>
  <component
    :is="to ? AppLink : 'div'"
    :to="to"
    :target="to ? target : undefined"
    data-slot="feature-item"
    :class="cn(
      'flex flex-col gap-2 border-r border-b border-border p-6 text-sm no-underline',
      to && 'outline-none transition-colors hover:bg-muted/40 focus-visible:bg-muted/40 focus-visible:ring-2 focus-visible:ring-ring/50 focus-visible:ring-inset',
      props.class,
    )"
  >
    <p
      v-if="icon || title || $slots.title"
      class="flex items-center gap-2 font-medium text-foreground"
    >
      <Icon
        v-if="icon"
        :name="icon"
        class="size-4 shrink-0 text-muted-foreground"
        aria-hidden="true"
      />
      <slot
        name="title"
        mdc-unwrap="p"
      >
        {{ title }}
      </slot>
    </p>
    <div
      v-if="description || $slots.description || $slots.default"
      class="leading-relaxed text-muted-foreground [&_p]:my-0"
    >
      <slot name="description">
        {{ description }}
      </slot>
      <slot />
    </div>
  </component>
</template>

<script setup lang="ts">
import type { HTMLAttributes } from 'vue';
import { AppLink } from '#components';
import { cn } from '../../lib/utils';

/** One cell of a `FeatureGrid`. */
const props = defineProps<{
  title?: string;
  description?: string;
  icon?: string;
  to?: string;
  target?: string;
  class?: HTMLAttributes['class'];
}>();
</script>
