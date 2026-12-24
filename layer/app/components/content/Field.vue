<template>
  <component
    :is="as"
    data-slot="field"
    class="my-5 text-sm [[data-slot=field-group]_&]:my-0 [[data-slot=field-group]_&]:py-4"
  >
    <div class="flex flex-wrap items-center gap-x-2 gap-y-1">
      <code class="max-w-full rounded-md bg-muted px-1.5 py-0.5 font-mono text-[0.8125rem] font-semibold wrap-break-word text-foreground">{{ name }}</code>
      <code
        v-if="type"
        class="max-w-full font-mono text-[0.8125rem] wrap-break-word text-muted-foreground"
      >{{ type }}</code>
      <span
        v-if="required"
        class="text-xs font-medium text-destructive"
      >{{ t('prose.required') }}</span>
      <span
        v-if="defaultValue !== undefined && defaultValue !== ''"
        class="ml-auto text-xs text-muted-foreground"
      >
        {{ t('prose.defaultValue') }}: <code class="font-mono text-foreground">{{ defaultValue }}</code>
      </span>
    </div>
    <div
      v-if="description || $slots.default"
      class="mt-2 leading-6 text-muted-foreground [&>*:first-child]:mt-0! [&>*:last-child]:mb-0!"
    >
      <slot>{{ description }}</slot>
    </div>
  </component>
</template>

<script setup lang="ts">
const { as = 'div', defaultValue = undefined } = defineProps<{
  name?: string;
  type?: string;
  description?: string;
  required?: boolean;
  defaultValue?: string | number | boolean;
  as?: string;
}>();

const { t } = useShadcnDocsI18n();
</script>
