<template>
  <nav
    v-if="links.length"
    :aria-label="t('blog.toc')"
    class="flex flex-col gap-2 text-sm"
    data-slot="blog-toc"
  >
    <p class="font-medium text-foreground">
      {{ t('blog.toc') }}
    </p>
    <ul class="flex flex-col gap-1.5 text-muted-foreground">
      <li
        v-for="link in links"
        :key="link.id"
        :class="{ 'pl-3': link.depth > 2 }"
      >
        <a
          :href="`#${link.id}`"
          class="block leading-snug transition-colors hover:text-foreground"
        >{{ link.text }}</a>
      </li>
    </ul>
  </nav>
</template>

<script setup lang="ts">
interface TocLink {
  id: string;
  depth: number;
  text: string;
  children?: TocLink[];
}

const props = defineProps<{
  links?: TocLink[];
}>();

const { t } = useShadcnDocsI18n();

const links = computed(() => {
  const flat: TocLink[] = [];
  const walk = (items: TocLink[] = []) => {
    for (const item of items) {
      flat.push(item);
      walk(item.children);
    }
  };
  walk(props.links);
  return flat;
});
</script>
