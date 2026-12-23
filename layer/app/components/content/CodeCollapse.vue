<template>
  <div
    data-slot="code-collapse"
    :data-state="open ? 'open' : 'closed'"
    :class="cn(
      'relative my-6 [&>[data-slot=code-block]]:my-0',
      open
        ? '[&_[data-slot=code-body]]:pb-14'
        : '[&_[data-slot=code-body]]:max-h-48 [&_[data-slot=code-body]]:overflow-hidden',
    )"
  >
    <slot />
    <div
      class="pointer-events-none absolute inset-x-px bottom-px z-10 flex h-16 items-center justify-center rounded-b-xl"
      :class="!open && 'bg-linear-to-t from-muted to-transparent'"
    >
      <UiButton
        type="button"
        variant="outline"
        size="sm"
        class="pointer-events-auto bg-background dark:bg-card dark:hover:bg-muted"
        :aria-expanded="open"
        @click="open = !open"
      >
        <Icon
          :name="icon"
          class="size-3.5 transition-transform"
          :class="{ 'rotate-180': open }"
          aria-hidden="true"
        />
        {{ label }}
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

const label = computed(() => {
  const name = props.name ?? t('prose.codeCollapse.name');
  const action = open.value ? props.closeText : props.openText;
  return action === undefined
    ? t(open.value ? 'prose.codeCollapse.close' : 'prose.codeCollapse.open', { name })
    : `${action} ${name}`;
});
</script>
