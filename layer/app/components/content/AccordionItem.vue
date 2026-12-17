<template>
  <UiAccordionItem
    :value="value ?? fallbackValue"
    data-slot="prose-accordion-item"
  >
    <UiAccordionTrigger class="py-3 text-sm hover:no-underline">
      <span class="flex items-center gap-2">
        <Icon
          v-if="icon"
          :name="icon"
          class="size-4 shrink-0 text-muted-foreground"
          aria-hidden="true"
        />
        <slot
          name="title"
          mdc-unwrap="p"
        >{{ label ?? title }}</slot>
      </span>
    </UiAccordionTrigger>
    <UiAccordionContent class="text-muted-foreground [&>*:first-child]:mt-0! [&>*:last-child]:mb-0!">
      <p
        v-if="description"
        class="mb-2"
      >
        {{ description }}
      </p>
      <slot name="content">
        {{ content }}
      </slot>
      <slot />
    </UiAccordionContent>
  </UiAccordionItem>
</template>

<script setup lang="ts">
defineProps<{
  /** Set by `Accordion` (item index) unless given explicitly. */
  value?: string;
  label?: string;
  description?: string;
  icon?: string;
  /** v1 names for `label` and the body. */
  title?: string;
  content?: string;
}>();

const fallbackValue = useId();
</script>
