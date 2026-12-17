<template>
  <UiPopover v-model:open="open">
    <UiPopoverTrigger as-child>
      <UiButton
        variant="outline"
        role="combobox"
        :aria-expanded="open"
        class="w-60 max-w-full justify-between font-normal"
      >
        <span class="flex min-w-0 items-center gap-2">
          <Icon
            v-if="activeItem?.icon"
            :name="activeItem.icon"
            class="size-4"
          />
          <span class="truncate">{{ activeItem?.label }}</span>
        </span>
        <Icon
          name="lucide:chevrons-up-down"
          class="size-4 opacity-50"
        />
      </UiButton>
    </UiPopoverTrigger>
    <UiPopoverContent
      align="start"
      class="w-60 p-0"
    >
      <UiCommand>
        <UiCommandInput
          v-if="!disableSearch"
          :placeholder="searchPlaceholder || t('prose.tabs.searchPlaceholder')"
        />
        <UiCommandList>
          <UiCommandEmpty>{{ searchEmpty || t('prose.tabs.empty') }}</UiCommandEmpty>
          <UiCommandGroup>
            <UiCommandItem
              v-for="item in items"
              :key="item.value"
              :value="item.label"
              :data-checked="item.value === active"
              @select="select(item.value)"
            >
              <Icon
                v-if="item.icon"
                :name="item.icon"
                class="size-4"
              />
              {{ item.label }}
            </UiCommandItem>
          </UiCommandGroup>
        </UiCommandList>
      </UiCommand>
    </UiPopoverContent>
  </UiPopover>
</template>

<script setup lang="ts">
import type { MdcSlotItem } from '../../utils/mdcSlots';

defineProps<{
  items: MdcSlotItem[];
  active?: string;
  activeItem?: MdcSlotItem;
  disableSearch?: boolean;
  searchPlaceholder?: string;
  searchEmpty?: string;
}>();

const emit = defineEmits<{
  select: [value: string];
}>();

const { t } = useShadcnDocsI18n();
const open = ref(false);

function select(value: string) {
  emit('select', value);
  open.value = false;
}
</script>
