<template>
  <section
    data-slot="hero"
    class="flex flex-col items-center gap-4 py-12 text-center md:py-20"
  >
    <HeroAnnouncement
      v-if="announcement"
      :announcement="announcement"
    />
    <h1 class="max-w-3xl text-4xl leading-tight font-semibold tracking-tight text-balance text-foreground md:text-5xl">
      <slot
        name="title"
        mdc-unwrap="p"
      >
        {{ title }}
      </slot>
    </h1>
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

/** Centered landing section. */
defineProps<{
  title?: string;
  description?: string;
  announcement?: HeroAnnouncementData;
  actions?: HeroAction[];
}>();
</script>
