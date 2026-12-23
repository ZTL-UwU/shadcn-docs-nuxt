<template>
  <Icon
    v-if="isIconName"
    :name="name"
  />
  <LazySmartIcon
    v-else
    :name="name"
    :size="size"
  />
</template>

<script setup lang="ts">
/**
 * Icon from user config or frontmatter: an Iconify name, an emoji or an image
 * URL. The last two are rare, so `SmartIcon` only loads when one is used.
 */
const props = withDefaults(defineProps<{
  name: string;
  /** Size of an emoji or image in pixels. Iconify icons are sized with classes. */
  size?: number;
}>(), {
  size: 16,
});

const isIconName = computed(() => /^[\w-]+(?::[\w-]+)?$/.test(props.name));
</script>
