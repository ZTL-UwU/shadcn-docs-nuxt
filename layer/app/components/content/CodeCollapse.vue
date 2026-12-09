<template>
  <div
    data-slot="code-collapse"
    :data-state="open ? 'open' : 'closed'"
    :class="cn(
      'relative my-6 [&>[data-slot=code-block]]:my-0 [&>[data-slot=code-block]]:rounded-b-none [&>[data-slot=code-block]]:border-b-0',
      !open && '[&_[data-slot=code-body]]:max-h-48 [&_[data-slot=code-body]]:overflow-hidden',
    )"
  >
    <slot />
    <div class="relative flex justify-center rounded-b-xl border border-border bg-muted/40 p-1.5">
      <div
        v-if="!open"
        class="pointer-events-none absolute inset-x-px bottom-full h-16 bg-linear-to-t from-muted to-transparent"
        aria-hidden="true"
      />
      <UiButton
        type="button"
        variant="ghost"
        size="xs"
        class="text-muted-foreground"
        :aria-expanded="open"
        @click="open = !open"
      >
        <Icon
          :name="icon"
          class="size-3.5 transition-transform"
          :class="{ 'rotate-180': open }"
          aria-hidden="true"
        />
        {{ open ? (closeText ?? t('prose.codeCollapse.close')) : (openText ?? t('prose.codeCollapse.open')) }}
        {{ name ?? t('prose.codeCollapse.name') }}
      </UiButton>
    </div>
  </div>
</template>

<script setup lang="ts">
import { cn } from '../../lib/utils';

const props = withDefaults(defineProps<{
  icon?: string;
  name?: string;
  openText?: string;
  closeText?: string;
  /** Start expanded. */
  open?: boolean;
}>(), {
  icon: 'lucide:chevron-down',
  open: false,
});

const { t } = useShadcnDocsI18n();
const open = ref(props.open);
</script>
