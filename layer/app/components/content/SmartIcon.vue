<template>
  <NuxtImg
    v-if="kind === 'url'"
    :src="name"
    alt=""
    data-slot="smart-icon"
    class="inline-block align-middle"
    :style="dimensions"
  />
  <span
    v-else-if="kind === 'emoji'"
    data-slot="smart-icon"
    class="inline-flex items-center justify-center align-middle leading-none"
    :style="{ fontSize: size ? `${toPx(size)}` : undefined }"
    aria-hidden="true"
  >{{ name }}</span>
  <Icon
    v-else-if="name"
    :name="name"
    :size="size"
    data-slot="smart-icon"
    class="align-middle"
  />
</template>

<script setup lang="ts">
/**
 * `:icon{name}` in markdown (aliased in nuxt.config). Renders an Iconify
 * icon, an emoji, or an image URL.
 */
const props = defineProps<{
  name?: string;
  size?: number | string;
}>();

const kind = computed(() => {
  const name = props.name ?? '';
  if (/^(?:https?:)?\/\/|^\/|^\.\.?\//.test(name)) {
    return 'url';
  }
  // An Iconify name always has a `collection:icon` or `i-collection-icon` shape.
  if (!/^[\w-]+:[\w-]+$/.test(name) && !/^i-[\w-]+$/.test(name) && /\p{Extended_Pictographic}/u.test(name)) {
    return 'emoji';
  }
  return 'icon';
});

function toPx(value: number | string) {
  return typeof value === 'number' || /^\d+$/.test(value) ? `${value}px` : value;
}

const dimensions = computed(() => {
  const size = toPx(props.size ?? '1em');
  return { width: size, height: size };
});
</script>
