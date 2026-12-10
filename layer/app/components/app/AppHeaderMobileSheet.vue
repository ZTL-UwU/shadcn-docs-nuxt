<template>
  <UiSheet v-model:open="open">
    <UiSheetContent
      side="left"
      class="w-[85%] gap-0 p-0 sm:max-w-xs"
      @close-auto-focus="onCloseAutoFocus"
    >
      <UiSheetHeader class="h-(--header-height) flex-row items-center border-b px-4 py-0">
        <UiSheetTitle as-child>
          <div>
            <AppHeaderLogo always-show-title />
          </div>
        </UiSheetTitle>
        <UiSheetDescription class="sr-only">
          {{ t('header.menuDescription') }}
        </UiSheetDescription>
      </UiSheetHeader>

      <div class="no-scrollbar flex-1 overflow-y-auto overscroll-contain px-3 py-4">
        <AppHeaderMobileNav
          v-if="navItems.length"
          class="mb-4 border-b pb-4"
        />

        <DocsSectionLinks
          v-if="subNavigationMode && sections.length"
          class="mb-4"
        />

        <AppSearchButton
          v-if="searchInAside"
          :collapsible="false"
          class="mb-4 w-full"
          @click="open = false"
        />

        <DocsNavigation :items="subNavigationMode ? sidebarNavigation : (navigation ?? [])" />
      </div>
    </UiSheetContent>
  </UiSheet>
</template>

<script setup lang="ts">
const emit = defineEmits<{
  closeFocus: [];
}>();

const open = defineModel<boolean>('open', { default: false });

const appConfig = useAppConfig();
const { t } = useShadcnDocsI18n();
const navigation = useNavigationTree();
const { subNavigationMode, sections, sidebarNavigation } = useSubNavigation();

const navItems = computed(() => appConfig.header?.nav ?? []);
const searchInAside = computed(() => appConfig.search?.enable !== false && !!appConfig.search?.inAside);

// The sheet has no trigger of its own, so focus goes back to the header toggle.
function onCloseAutoFocus(event: Event) {
  event.preventDefault();
  emit('closeFocus');
}
</script>
