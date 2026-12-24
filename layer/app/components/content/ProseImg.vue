<template>
  <template v-if="zoomable">
    <button
      type="button"
      data-slot="prose-img"
      class="group/img relative inline-block max-w-full cursor-zoom-in rounded-lg outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
      :aria-label="t('prose.image.zoom')"
      @click="openZoom"
    >
      <NuxtImg
        v-bind="$attrs"
        :src="src"
        :alt="alt"
        :title="title"
        :width="width"
        :height="height"
        :class="imageClass"
      />
    </button>
    <LazyDocsImageZoomDialog
      v-if="zoomRequested"
      v-model:open="zoomOpen"
      :src="src"
      :alt="alt"
    />
  </template>
  <NuxtImg
    v-else
    v-bind="$attrs"
    data-slot="prose-img"
    :src="src"
    :alt="alt"
    :title="title"
    :width="width"
    :height="height"
    :class="cn('inline-block', imageClass)"
  />
</template>

<script setup lang="ts">
import type { HTMLAttributes } from 'vue';
import { cn } from '../../lib/utils';

defineOptions({ inheritAttrs: false });

const props = withDefaults(defineProps<{
  src?: string;
  alt?: string;
  title?: string;
  width?: string | number;
  height?: string | number;
  /** Click to open the image in a dialog. Defaults to `appConfig.prose.imageZoom`. */
  zoom?: boolean;
  /** Adds a border and shadow so screenshots stand out from the page. */
  lifted?: boolean;
  class?: HTMLAttributes['class'];
}>(), {
  src: '',
  alt: '',
  zoom: undefined,
  lifted: false,
});

const appConfig = useAppConfig();
const { t } = useShadcnDocsI18n();
const inProseLink = inject('shadcn-docs:in-prose-link', false);

const zoomable = computed(() => !inProseLink && (props.zoom ?? appConfig.prose?.imageZoom !== false));
const zoomRequested = ref(false);
const zoomOpen = ref(false);

function openZoom() {
  zoomRequested.value = true;
  zoomOpen.value = true;
}

const imageClass = computed(() => cn(
  'h-auto max-w-full rounded-lg',
  props.lifted && 'border border-border shadow-md',
  props.class,
));
</script>
