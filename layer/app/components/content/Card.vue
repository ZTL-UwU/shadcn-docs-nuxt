<template>
  <div
    data-slot="prose-card"
    :class="cn(
      'group/card relative my-4 flex flex-col overflow-hidden rounded-xl bg-card text-sm text-card-foreground ring-1 ring-foreground/10',
      to && [blockLinkClasses.root, 'transition-colors hover:bg-muted/50'],
      '[[data-slot=card-group]_&]:my-0',
      props.class,
    )"
  >
    <NuxtImg
      v-if="img"
      :src="img"
      :alt="title || ''"
      class="aspect-video w-full border-b border-border object-cover"
    />
    <div :class="cn('relative flex flex-1 gap-4 p-5', horizontal ? 'flex-row items-start' : 'flex-col')">
      <div
        v-if="icon"
        :class="cn('flex size-9 shrink-0 items-center justify-center rounded-lg border border-border bg-background', iconColor)"
      >
        <Icon
          :name="icon"
          :size="iconSize"
          :class="iconSize ? undefined : 'size-[1.125rem]'"
          aria-hidden="true"
        />
      </div>
      <div
        :id="to ? contentId : undefined"
        :class="cn('min-w-0 flex-1 space-y-1.5 wrap-break-word', to && blockLinkClasses.content)"
      >
        <p
          v-if="title || $slots.title"
          :class="cn('text-base leading-snug font-medium text-foreground', to && showLinkIcon && 'pr-6')"
        >
          <slot
            name="title"
            mdc-unwrap="p"
          >
            {{ title }}
          </slot>
        </p>
        <div
          v-if="description || $slots.description"
          class="leading-6 text-muted-foreground"
        >
          <slot name="description">
            {{ description }}
          </slot>
        </div>
        <div
          v-if="$slots.default || $slots.content"
          class="leading-6 text-muted-foreground [&>*:first-child]:mt-0! [&>*:last-child]:mb-0!"
        >
          <slot name="content" />
          <slot />
        </div>
      </div>
      <Icon
        v-if="to && showLinkIcon"
        name="lucide:arrow-up-right"
        class="absolute top-5 right-4 size-4 text-muted-foreground transition-colors group-hover/card:text-foreground"
        aria-hidden="true"
      />
    </div>
    <div
      v-if="$slots.footer"
      :class="cn('border-t border-border bg-muted/40 px-5 py-3 text-muted-foreground', to && blockLinkClasses.content)"
    >
      <slot
        name="footer"
        mdc-unwrap="p"
      />
    </div>
    <AppLink
      v-if="to"
      :to="to"
      :target="resolvedTarget"
      :aria-label="title"
      :aria-labelledby="title ? undefined : contentId"
      :class="blockLinkClasses.overlay"
    />
  </div>
</template>

<script setup lang="ts">
import type { HTMLAttributes } from 'vue';
import type { ProseColor } from '../../utils/mdcSlots';
import { cn } from '../../lib/utils';
import { blockLinkClasses, proseColorClasses, resolveProseColor } from '../../utils/mdcSlots';

const props = withDefaults(defineProps<{
  title?: string;
  description?: string;
  icon?: string;
  /** Tints the icon. */
  color?: ProseColor;
  to?: string;
  target?: string;
  /** Image shown above the content. */
  img?: string;
  /** Put the icon beside the text instead of above it. */
  horizontal?: boolean;
  iconSize?: number | string;
  showLinkIcon?: boolean;
  class?: HTMLAttributes['class'];
}>(), {
  showLinkIcon: true,
});

const contentId = useId();
const resolvedTarget = computed(() => props.target ?? (isExternalLink(props.to) ? '_blank' : undefined));
const iconColor = computed(() => props.color ? proseColorClasses[resolveProseColor(props.color)].icon : 'text-foreground');
</script>
