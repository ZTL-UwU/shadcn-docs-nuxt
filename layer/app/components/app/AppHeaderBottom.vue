<template>
  <div
    data-slot="app-header-bottom"
    class="hidden h-(--sub-header-height) border-t lg:block"
  >
    <nav
      :aria-label="t('nav.sections')"
      class="mx-auto flex h-full w-full max-w-(--container-max-width) items-stretch gap-6 overflow-x-auto px-4 sm:px-6 lg:px-8"
    >
      <AppLink
        v-for="section in sections"
        :key="section.to"
        :to="section.to"
        prefetch-on="interaction"
        :aria-current="section.active ? 'true' : undefined"
        class="-mb-px flex shrink-0 items-center gap-2 border-b-2 text-sm font-medium transition-colors"
        :class="section.active
          ? 'border-primary text-foreground'
          : 'border-transparent text-muted-foreground hover:text-foreground'"
      >
        <AppIcon
          v-if="section.icon"
          :name="section.icon"
          class="size-4"
        />
        {{ section.label }}
      </AppLink>
    </nav>
  </div>
</template>

<script setup lang="ts">
const { sections } = useSubNavigation();
const { t } = useShadcnDocsI18n();
</script>
