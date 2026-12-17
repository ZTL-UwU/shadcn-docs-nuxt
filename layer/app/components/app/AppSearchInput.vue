<template>
  <div
    data-slot="app-search-input"
    class="p-1 pb-0"
  >
    <UiInputGroup class="h-9 rounded-lg border-input/30 bg-input/30 shadow-none">
      <UiInputGroupAddon>
        <Icon
          name="lucide:search"
          class="size-4 shrink-0 opacity-50"
        />
      </UiInputGroupAddon>
      <ListboxFilter
        v-model="model"
        data-slot="input-group-control"
        auto-focus
        :placeholder="placeholder"
        autocomplete="off"
        autocorrect="off"
        spellcheck="false"
        enterkeyhint="go"
        class="h-full min-w-0 flex-1 bg-transparent text-sm outline-hidden placeholder:text-muted-foreground"
      />
      <UiInputGroupAddon
        v-if="loading"
        align="inline-end"
      >
        <Icon
          name="lucide:loader-circle"
          class="size-4 animate-spin"
        />
      </UiInputGroupAddon>
    </UiInputGroup>
  </div>
</template>

<script setup lang="ts">
import { injectListboxRootContext, ListboxFilter } from 'reka-ui';

const props = defineProps<{
  placeholder?: string;
  loading?: boolean;
  /** Changes whenever the rendered result list changes, so the first item gets highlighted again. */
  resultsKey?: string | number;
}>();

const model = defineModel<string>({ default: '' });

// The Command root is a reka-ui Listbox: highlight its first item when results
// arrive (asynchronously for FTS), so Enter always has a target.
const listbox = injectListboxRootContext();
watch(() => props.resultsKey, () => listbox.highlightFirstItem());
onMounted(() => listbox.highlightFirstItem());
</script>
