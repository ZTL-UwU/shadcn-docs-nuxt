<template>
  <UiDialog v-if="zoomable">
    <UiDialogTrigger as-child>
      <button
        type="button"
        data-slot="prose-img"
        class="group/img relative my-6 inline-block max-w-full cursor-zoom-in rounded-lg outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
        :aria-label="t('prose.image.zoom')"
      >
        <NuxtImg
          :src="src"
          :alt="alt"
          :width="width"
          :height="height"
          :class="imageClass"
        />
      </button>
    </UiDialogTrigger>
    <UiDialogContent class="w-auto max-w-[calc(100%-2rem)] p-2 sm:max-w-[min(64rem,calc(100%-4rem))]">
      <UiDialogTitle class="sr-only">
        {{ alt || t('prose.image.zoom') }}
      </UiDialogTitle>
      <UiDialogDescription class="sr-only">
        {{ t('prose.image.description') }}
      </UiDialogDescription>
      <NuxtImg
        :src="src"
        :alt="alt"
        class="max-h-[85svh] w-auto rounded-lg object-contain"
      />
    </UiDialogContent>
  </UiDialog>
  <NuxtImg
    v-else
    data-slot="prose-img"
    :src="src"
    :alt="alt"
    :width="width"
    :height="height"
    :class="cn('my-6 inline-block', imageClass)"
  />
</template>

<script setup lang="ts">
import { cn } from '../../lib/utils';

const props = withDefaults(defineProps<{
  src?: string;
  alt?: string;
  width?: string | number;
  height?: string | number;
  /** Click to open the image in a dialog. Defaults to `appConfig.prose.imageZoom`. */
  zoom?: boolean;
  /** Adds a border and shadow so screenshots stand out from the page. */
  lifted?: boolean;
}>(), {
  src: '',
  alt: '',
  zoom: undefined,
  lifted: false,
});

const appConfig = useAppConfig();
const { t } = useShadcnDocsI18n();

const zoomable = computed(() => props.zoom ?? appConfig.prose?.imageZoom !== false);

const imageClass = computed(() => cn(
  'h-auto max-w-full rounded-lg',
  props.lifted && 'border border-border shadow-md',
));
</script>
