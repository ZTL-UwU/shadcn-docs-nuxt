<template>
  <section
    data-slot="hero-alt"
    class="grid grid-cols-1 items-center gap-10 py-12 md:py-20 lg:grid-cols-2"
  >
    <div class="flex min-w-0 flex-col items-start gap-4">
      <HeroAnnouncement
        v-if="announcement"
        :announcement="announcement"
      />
      <component
        :is="titleAs ?? (inPreview ? 'h2' : 'h1')"
        class="max-w-full text-4xl leading-tight font-semibold tracking-tight text-balance wrap-break-word text-foreground md:text-5xl"
      >
        <slot
          name="title"
          mdc-unwrap="p"
        >
          {{ title }}
        </slot>
      </component>
      <p
        v-if="description || $slots.description"
        class="max-w-xl text-base text-muted-foreground md:text-lg"
      >
        <slot
          name="description"
          mdc-unwrap="p"
        >
          {{ description }}
        </slot>
      </p>
      <HeroActions
        v-if="actions?.length"
        :actions="actions"
        class="mt-2"
      />
    </div>
    <div
      v-if="$slots.right"
      :class="cn(
        'flex min-w-0 items-center justify-center [&_img]:my-0',
        mobileRight === 'top' && 'order-first lg:order-none',
      )"
    >
      <slot name="right" />
    </div>
  </section>
</template>

<script setup lang="ts">
import type { HeroAction } from './HeroActions.vue';
import type { HeroAnnouncementData } from './HeroAnnouncement.vue';
import { cn } from '../../lib/utils';
import { IN_CODE_PREVIEW } from '../../utils/mdcSlots';

/** Left-aligned landing section with an optional `#right` slot. */
withDefaults(defineProps<{
  title?: string;
  description?: string;
  announcement?: HeroAnnouncementData;
  actions?: HeroAction[];
  /** Heading element of the title. `h1`, or `h2` inside a `::code-preview`. */
  titleAs?: 'h1' | 'h2';
  /** Where the `#right` slot goes on small screens. */
  mobileRight?: 'top' | 'bottom';
}>(), {
  mobileRight: 'bottom',
});

const inPreview = inject(IN_CODE_PREVIEW, false);
</script>
