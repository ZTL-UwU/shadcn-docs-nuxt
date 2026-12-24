<template>
  <section
    data-slot="hero"
    class="flex flex-col items-center gap-4 py-12 text-center md:py-20"
  >
    <HeroAnnouncement
      v-if="announcement"
      :announcement="announcement"
    />
    <component
      :is="titleAs ?? (inPreview ? 'h2' : 'h1')"
      class="w-full max-w-3xl text-4xl leading-tight font-semibold tracking-tight text-balance wrap-break-word text-foreground md:text-5xl"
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
      class="max-w-2xl text-base text-balance text-muted-foreground md:text-lg"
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
      class="mt-2 justify-center"
    />
    <div
      v-if="$slots.default"
      class="mt-6 w-full"
    >
      <slot />
    </div>
  </section>
</template>

<script setup lang="ts">
import type { HeroAction } from './HeroActions.vue';
import type { HeroAnnouncementData } from './HeroAnnouncement.vue';
import { IN_CODE_PREVIEW } from '../../utils/mdcSlots';

/** Centered landing section. */
defineProps<{
  title?: string;
  description?: string;
  announcement?: HeroAnnouncementData;
  actions?: HeroAction[];
  /** Heading element of the title. `h1`, or `h2` inside a `::code-preview`. */
  titleAs?: 'h1' | 'h2';
}>();

const inPreview = inject(IN_CODE_PREVIEW, false);
</script>
