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
        <div
          v-if="navItems.length"
          class="mb-4 flex flex-col gap-0.5 border-b pb-4"
        >
          <template
            v-for="(item, index) in navItems"
            :key="index"
          >
            <p
              v-if="item.links?.length"
              class="px-2 pt-2 pb-1 text-xs font-medium text-muted-foreground"
            >
              {{ item.title }}
            </p>
            <AppLink
              v-for="link in item.links?.length ? item.links : [item]"
              :key="`${link.title}-${link.to}`"
              :to="link.to"
              :target="link.target"
              class="flex h-8 items-center gap-2 rounded-md px-2 text-[0.8rem] font-medium text-muted-foreground transition-colors hover:bg-accent/50 hover:text-foreground"
            >
              <Icon
                v-if="link.icon"
                :name="link.icon"
                class="size-4"
              />
              {{ link.title }}
              <Icon
                v-if="link.target === '_blank'"
                name="lucide:arrow-up-right"
                class="size-3 opacity-60"
              />
            </AppLink>
          </template>
        </div>

        <div
          v-if="subNavigationMode && sections.length"
          class="mb-4 flex flex-col gap-0.5 border-b pb-4"
        >
          <AppLink
            v-for="section in sections"
            :key="section.to"
            :to="section.to"
            class="flex h-8 items-center gap-2 rounded-md px-2 text-[0.8rem] font-medium transition-colors"
            :class="section.active ? 'bg-accent text-accent-foreground' : 'text-muted-foreground hover:bg-accent/50 hover:text-foreground'"
          >
            <Icon
              v-if="section.icon"
              :name="section.icon"
              class="size-4"
            />
            {{ section.label }}
          </AppLink>
        </div>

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
