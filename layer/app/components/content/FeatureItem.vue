<template>
  <div
    data-slot="feature-item"
    :class="cn(
      'relative flex min-w-0 flex-col gap-2 border-r border-b border-border p-6 text-sm wrap-break-word',
      to && [blockLinkClasses.root, 'transition-colors hover:bg-muted/40'],
      props.class,
    )"
  >
    <p
      v-if="icon || title || $slots.title"
      :id="to ? titleId : undefined"
      :class="cn('flex items-center gap-2 font-medium text-foreground', to && blockLinkClasses.content)"
    >
      <Icon
        v-if="icon"
        :name="icon"
        class="size-4 shrink-0 text-muted-foreground"
        aria-hidden="true"
      />
      <span class="min-w-0">
        <slot
          name="title"
          mdc-unwrap="p"
        >
          {{ title }}
        </slot>
      </span>
    </p>
    <div
      v-if="description || $slots.description || $slots.default"
      :class="cn('leading-relaxed text-muted-foreground [&_p]:my-0', to && blockLinkClasses.content)"
    >
      <slot name="description">
        {{ description }}
      </slot>
      <slot />
    </div>
    <AppLink
      v-if="to"
      :to="to"
      :target="target"
      :aria-label="title"
      :aria-labelledby="title ? undefined : titleId"
      :class="blockLinkClasses.overlay"
    />
  </div>
</template>

<script setup lang="ts">
import type { HTMLAttributes } from 'vue';
import { cn } from '../../lib/utils';
import { blockLinkClasses } from '../../utils/mdcSlots';

/** One cell of a `FeatureGrid`. */
const props = defineProps<{
  title?: string;
  description?: string;
  icon?: string;
  to?: string;
  target?: string;
  class?: HTMLAttributes['class'];
}>();

const titleId = useId();
</script>
