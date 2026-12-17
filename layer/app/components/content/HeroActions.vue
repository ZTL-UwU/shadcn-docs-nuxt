<template>
  <div
    data-slot="hero-actions"
    class="flex flex-wrap items-center gap-2"
  >
    <ButtonLink
      v-for="action in actions"
      :key="`${action.name}-${action.to}`"
      :to="action.to"
      :target="action.target"
      :variant="action.variant ?? 'default'"
      :size="action.size ?? 'default'"
      :left-icon="action.leftIcon ?? action.icon"
      :right-icon="action.rightIcon"
      :label="action.name"
    />
  </div>
</template>

<script setup lang="ts">
export interface HeroAction {
  name: string;
  to?: string;
  target?: string;
  variant?: 'default' | 'secondary' | 'link' | 'destructive' | 'outline' | 'ghost';
  size?: 'default' | 'xs' | 'sm' | 'lg';
  icon?: string;
  leftIcon?: string;
  rightIcon?: string;
}

defineProps<{ actions: HeroAction[] }>();
</script>
