<template>
  <!-- Placeholder sidebar: P2A replaces DocsAsideLeft with DocsAsideLeftTop + DocsAsideLeftBody + DocsNavigation -->
  <nav
    v-if="sidebarNavigation.length"
    aria-label="Documentation"
    class="space-y-4 text-sm"
    data-slot="docs-aside-left"
  >
    <div
      v-for="item in sidebarNavigation"
      :key="item.path"
      class="space-y-1"
    >
      <template v-if="item.children?.length">
        <p class="px-2 py-1 text-xs font-medium text-muted-foreground">
          {{ item.title }}
        </p>
        <ul class="space-y-0.5">
          <li
            v-for="child in item.children"
            :key="child.path"
          >
            <NuxtLink
              :to="child.path"
              class="block rounded-md px-2 py-1.5 transition-colors"
              :class="route.path === child.path
                ? 'bg-accent font-medium text-accent-foreground'
                : 'text-muted-foreground hover:bg-muted hover:text-foreground'"
            >
              {{ child.title }}
            </NuxtLink>
          </li>
        </ul>
      </template>
      <NuxtLink
        v-else
        :to="item.path"
        class="block rounded-md px-2 py-1.5 transition-colors"
        :class="route.path === item.path
          ? 'bg-accent font-medium text-accent-foreground'
          : 'text-muted-foreground hover:bg-muted hover:text-foreground'"
      >
        {{ item.title }}
      </NuxtLink>
    </div>
  </nav>
</template>

<script setup lang="ts">
const route = useRoute();
const { sidebarNavigation } = useSubNavigation();
</script>
