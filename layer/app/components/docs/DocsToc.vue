<template>
  <nav
    v-if="items.length"
    data-slot="docs-toc"
    :aria-label="heading"
    class="flex flex-col gap-2"
  >
    <p
      v-if="!hideTitle"
      class="text-xs font-medium text-muted-foreground"
    >
      {{ heading }}
    </p>
    <div class="relative">
      <span
        v-if="progressBar"
        aria-hidden="true"
        class="absolute inset-y-0 left-0 w-px bg-border"
      />
      <span
        v-if="progressBar"
        aria-hidden="true"
        class="absolute left-0 w-px bg-primary transition-[top,height,opacity] duration-200 ease-out"
        :style="thumbStyle"
      />
      <ul
        ref="list"
        class="flex flex-col"
      >
        <li
          v-for="item in items"
          :key="item.id"
          :data-toc-id="item.id"
        >
          <NuxtLink
            :to="`#${item.id}`"
            :data-active="isHighlighted(item.id) || undefined"
            class="block py-1 text-[0.8rem] leading-snug text-muted-foreground no-underline transition-colors hover:text-foreground data-active:text-foreground"
            :class="[depthClass(item.depth), progressBar && 'pl-3']"
            @click="emit('navigate', item.id)"
          >
            {{ item.text }}
          </NuxtLink>
        </li>
      </ul>
    </div>
  </nav>
</template>

<script setup lang="ts">
import type { TocLink } from '@nuxt/content';

const props = defineProps<{
  links: TocLink[];
  title?: string;
  hideTitle?: boolean;
  /** Hide the progress rail (the mobile TOC is measured while collapsed). */
  noProgress?: boolean;
}>();

const emit = defineEmits<{
  navigate: [id: string];
}>();

const appConfig = useAppConfig();
const { t } = useShadcnDocsI18n();

interface TocItem {
  id: string;
  text: string;
  depth: number;
}

function flatten(links: TocLink[] = []): TocItem[] {
  return links
    .filter(link => link.id !== 'hide-toc')
    .flatMap(link => [{ id: link.id, text: link.text, depth: link.depth }, ...flatten(link.children)]);
}

const items = computed(() => flatten(props.links));
const minDepth = computed(() => Math.min(...items.value.map(item => item.depth), 2));
const heading = computed(() => props.title || appConfig.toc?.title || t('docs.toc'));
const progressBar = computed(() => !props.noProgress && appConfig.toc?.progressBar !== false);

const { activeId, visibleIds } = useScrollspy(() => items.value.map(item => item.id));

function isHighlighted(id: string): boolean {
  return progressBar.value ? visibleIds.value.includes(id) : activeId.value === id;
}

function depthClass(depth: number): string {
  const level = depth - minDepth.value;
  return level <= 0 ? '' : level === 1 ? 'ml-3' : 'ml-6';
}

// The rail thumb spans every link whose section is on screen. It is measured
// after mount, so server and client render the same (empty) style first.
const list = useTemplateRef<HTMLElement>('list');
const thumb = ref({ top: 0, height: 0 });
const thumbStyle = computed(() => ({
  top: `${thumb.value.top}px`,
  height: `${thumb.value.height}px`,
  opacity: thumb.value.height ? 1 : 0,
}));

function measureThumb() {
  const container = list.value;
  const ids = visibleIds.value;
  if (!container || !ids.length) {
    thumb.value = { top: thumb.value.top, height: 0 };
    return;
  }
  const rows = ids
    .map(id => container.querySelector<HTMLElement>(`[data-toc-id="${CSS.escape(id)}"]`))
    .filter((row): row is HTMLElement => !!row);
  if (!rows.length) {
    thumb.value = { top: thumb.value.top, height: 0 };
    return;
  }
  const first = rows[0]!;
  const last = rows.at(-1)!;
  thumb.value = { top: first.offsetTop, height: last.offsetTop + last.offsetHeight - first.offsetTop };
}

watch([visibleIds, items], () => nextTick(measureThumb), { flush: 'post' });
onMounted(measureThumb);
</script>
