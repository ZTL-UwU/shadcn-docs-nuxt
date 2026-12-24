<template>
  <UiAccordionItem
    :value="value ?? fallbackValue"
    data-slot="prose-accordion-item"
  >
    <UiAccordionTrigger class="min-w-0 gap-4 py-3 text-sm hover:no-underline">
      <span class="flex min-w-0 items-center gap-2">
        <Icon
          v-if="icon"
          :name="icon"
          class="size-4 shrink-0 text-muted-foreground"
          aria-hidden="true"
        />
        <span class="min-w-0 wrap-break-word">
          <slot
            name="title"
            mdc-unwrap="p"
          >{{ label ?? title }}</slot>
        </span>
      </span>
    </UiAccordionTrigger>
    <UiAccordionContent class="wrap-break-word text-muted-foreground [&>*:first-child]:mt-0! [&>*:last-child]:mb-0!">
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
