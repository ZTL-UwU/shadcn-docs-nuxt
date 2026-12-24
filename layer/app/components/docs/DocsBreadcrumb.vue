<template>
  <UiBreadcrumb
    v-if="items.length > 1"
    data-slot="docs-breadcrumb"
  >
    <UiBreadcrumbList class="text-[0.8rem]">
      <template
        v-for="(item, index) in items"
        :key="item.path"
      >
        <UiBreadcrumbItem class="max-w-full min-w-0">
          <UiBreadcrumbPage
            v-if="index === items.length - 1"
            class="truncate"
          >
            {{ item.title }}
          </UiBreadcrumbPage>
          <UiBreadcrumbLink
            v-else-if="item.page !== false"
            as-child
          >
            <AppLink :to="item.path">
              {{ item.title }}
            </AppLink>
          </UiBreadcrumbLink>
          <span v-else>{{ item.title }}</span>
        </UiBreadcrumbItem>
        <UiBreadcrumbSeparator v-if="index < items.length - 1" />
      </template>
    </UiBreadcrumbList>
  </UiBreadcrumb>
</template>

<script setup lang="ts">
import { findPageBreadcrumb } from '@nuxt/content/utils';

const props = defineProps<{
  path: string;
}>();

const navigation = useNavigationTree();

// Folders without an index page (`page: false`) are shown as plain text.
const items = computed(() => findPageBreadcrumb(navigation.value ?? undefined, props.path, { current: true, indexAsChild: true }));
</script>
