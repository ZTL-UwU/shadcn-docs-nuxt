<template>
  <UiCollapsible
    v-model:open="open"
    data-slot="prose-collapsible"
    :class="cn('my-5', variant === 'card' && 'rounded-xl border border-border')"
  >
    <UiCollapsibleTrigger as-child>
      <button
        type="button"
        :class="cn(
          'group/trigger flex items-center gap-1.5 rounded-md text-sm font-medium text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50',
          variant === 'card' && 'w-full justify-between gap-4 px-4 py-3 text-foreground',
        )"
      >
        <Icon
          v-if="variant !== 'card'"
          :name="icon"
          class="size-4 shrink-0 transition-transform group-data-[state=open]/trigger:rotate-180"
          aria-hidden="true"
        />
        <span class="min-w-0 text-left wrap-break-word">
          <slot
            name="title"
            mdc-unwrap="p"
          >{{ label }}</slot>
        </span>
        <Icon
          v-if="variant === 'card'"
          name="lucide:chevrons-up-down"
          class="size-4 shrink-0 text-muted-foreground"
          aria-hidden="true"
        />
      </button>
    </UiCollapsibleTrigger>
    <UiCollapsibleContent>
      <div
        :class="cn(
          'text-sm wrap-break-word [&>*:first-child]:mt-0! [&>*:last-child]:mb-0!',
          variant === 'card' ? 'border-t border-border px-4 py-3' : 'mt-3 border-l border-border pl-4',
        )"
      >
        <slot name="content" />
        <slot />
      </div>
    </UiCollapsibleContent>
  </UiCollapsible>
</template>

<script setup lang="ts">
import { cn } from '../../lib/utils';

const props = withDefaults(defineProps<{
  /** What is hidden, used in the trigger label (`Show properties`). */
  name?: string;
  openText?: string;
  closeText?: string;
  icon?: string;
  /** Fixed trigger label (v1); overrides `name`, `openText` and `closeText`. */
  title?: string;
  variant?: 'simple' | 'card';
  defaultOpen?: boolean;
}>(), {
  icon: 'lucide:chevron-down',
  variant: 'simple',
  defaultOpen: false,
});

const { t } = useShadcnDocsI18n();
const open = ref(props.defaultOpen);

const label = computed(() => {
  if (props.title) {
    return props.title;
  }
  const name = props.name ?? t('prose.collapsible.name');
  const action = open.value ? props.closeText : props.openText;
  return action === undefined
    ? t(open.value ? 'prose.collapsible.close' : 'prose.collapsible.open', { name })
    : `${action} ${name}`;
});
</script>
