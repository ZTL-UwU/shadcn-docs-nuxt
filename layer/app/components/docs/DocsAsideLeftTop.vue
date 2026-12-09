<template>
  <div
    v-if="showSearch || subNavigationMode === 'aside'"
    data-slot="docs-aside-left-top"
    class="mb-4 flex flex-col gap-4"
  >
    <AppSearchButton
      v-if="showSearch"
      :collapsible="false"
      class="w-full"
    />

    <template v-if="subNavigationMode === 'aside' && sections.length">
      <ul class="flex flex-col gap-0.5">
        <li
          v-for="section in sections"
          :key="section.to"
        >
          <AppLink
            :to="section.to"
            :aria-current="section.active ? 'page' : undefined"
            class="group/anchor flex h-8 items-center gap-2.5 rounded-md px-2 text-[0.8rem] font-medium transition-colors"
            :class="section.active ? 'text-foreground' : 'text-muted-foreground hover:text-foreground'"
          >
            <span
              class="flex size-6 items-center justify-center rounded-md border transition-colors"
              :class="section.active ? 'border-primary bg-primary text-primary-foreground' : 'bg-background group-hover/anchor:bg-muted'"
            >
              <Icon
                :name="section.icon || 'lucide:folder'"
                class="size-3.5"
              />
            </span>
            {{ section.label }}
          </AppLink>
        </li>
      </ul>
      <UiSeparator />
    </template>
  </div>
</template>

<script setup lang="ts">
const appConfig = useAppConfig();
const { subNavigationMode, sections } = useSubNavigation();

const showSearch = computed(() => appConfig.search?.enable !== false && !!appConfig.search?.inAside);
</script>
