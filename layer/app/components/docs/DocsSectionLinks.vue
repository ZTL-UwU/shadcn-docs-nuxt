<template>
  <ul
    data-slot="docs-section-links"
    class="flex flex-col gap-0.5 border-b pb-4"
  >
    <li
      v-for="section in sections"
      :key="section.to"
    >
      <AppLink
        :to="section.to"
        prefetch-on="interaction"
        :aria-current="section.active ? 'page' : undefined"
        class="flex h-8 items-center gap-2 rounded-md px-2 text-[0.8rem] font-medium text-foreground transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
        :class="section.active
          ? 'bg-accent text-accent-foreground'
          : 'hover:bg-accent hover:text-accent-foreground'"
        @click="emit('navigate')"
      >
        <Icon
          v-if="section.icon"
          :name="section.icon"
          class="size-4 shrink-0"
        />
        <span class="truncate">{{ section.label }}</span>
        <span
          v-if="section.badges.length"
          class="flex shrink-0 items-center gap-1"
        >
          <DocsBadge
            v-for="(badge, index) in section.badges"
            :key="index"
            :badge="badge"
          />
        </span>
      </AppLink>
    </li>
  </ul>
</template>

<script setup lang="ts">
const emit = defineEmits<{
  navigate: [];
}>();

const { sections } = useSubNavigation();
</script>
