<template>
  <figure
    ref="root"
    class="my-6 overflow-hidden rounded-lg border border-border bg-card text-card-foreground"
    :data-state="state"
    data-slot="mermaid"
  >
    <div
      v-show="state === 'rendered'"
      ref="output"
      role="img"
      :aria-label="t('mermaid.label')"
      class="overflow-x-auto p-4 [&_svg]:mx-auto [&_svg]:block [&_svg]:h-auto"
    />

    <template v-if="state !== 'rendered'">
      <div
        v-if="state === 'loading'"
        class="flex items-center gap-2 border-b border-border px-4 py-2 text-xs text-muted-foreground"
        role="status"
      >
        <Icon
          name="lucide:loader-circle"
          class="size-3.5 animate-spin"
        />
        {{ t('mermaid.rendering') }}
      </div>
      <div
        v-else-if="state === 'error'"
        class="flex items-start gap-2 border-b border-border bg-destructive/5 px-4 py-2 text-xs text-destructive"
        role="alert"
      >
        <Icon
          name="lucide:circle-alert"
          class="mt-px size-3.5 shrink-0"
        />
        <span>{{ t('mermaid.error') }} {{ error }}</span>
      </div>
      <pre class="overflow-x-auto bg-muted/40 p-4 font-mono text-[0.8125rem] leading-relaxed text-foreground"><code>{{ source }}</code></pre>
    </template>
  </figure>
</template>

<script lang="ts">
import type { MermaidConfig } from 'mermaid';

type MermaidApi = typeof import('mermaid').default;

// Shared across instances: the library is fetched once, and only when a diagram scrolls into view.
let mermaidPromise: Promise<MermaidApi> | undefined;
// Mermaid holds global theme config across `initialize`/`render`, so serialize renders.
let renderQueue: Promise<void> = Promise.resolve();
function loadMermaid(): Promise<MermaidApi> {
  if (!import.meta.client) {
    return Promise.reject(new Error('Mermaid only runs on the client.'));
  }
  mermaidPromise ??= import('mermaid').then(module => module.default);
  return mermaidPromise;
}
</script>

<script setup lang="ts">
const props = defineProps<{
  code: string;
}>();

const { t } = useShadcnDocsI18n();

const root = ref<HTMLElement | null>(null);
const output = ref<HTMLElement | null>(null);
const state = ref<'idle' | 'loading' | 'rendered' | 'error'>('idle');
const error = ref('');

const source = computed(() => props.code?.trim() ?? '');
const renderId = `mermaid-${(useId() || 'diagram').replace(/[^\w-]/g, '')}`;
let renderCount = 0;

/** Converts any CSS color (OKLCH included) to hex, composited over `background`. */
function createColorResolver(background: string) {
  const canvas = document.createElement('canvas');
  canvas.width = 1;
  canvas.height = 1;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });

  return (color: string) => {
    if (!ctx || !color) {
      return undefined;
    }
    ctx.clearRect(0, 0, 1, 1);
    ctx.fillStyle = background || '#fff';
    ctx.fillRect(0, 0, 1, 1);
    ctx.fillStyle = color;
    ctx.fillRect(0, 0, 1, 1);
    const [r = 0, g = 0, b = 0] = ctx.getImageData(0, 0, 1, 1).data;
    return `#${[r, g, b].map(channel => channel.toString(16).padStart(2, '0')).join('')}`;
  };
}

/** Maps the active design tokens onto Mermaid's `base` theme. */
function readThemeVariables(): MermaidConfig['themeVariables'] {
  const html = document.documentElement;
  const styles = getComputedStyle(html);
  const token = (name: string) => styles.getPropertyValue(`--${name}`).trim();
  const background = token('background');
  const toHex = createColorResolver(background);
  const color = (name: string) => toHex(token(name));

  const foreground = color('foreground');
  const primary = color('primary');
  const secondary = color('secondary');
  const muted = color('muted');
  const border = color('border');
  const mutedForeground = color('muted-foreground');

  return {
    darkMode: html.classList.contains('dark'),
    fontFamily: getComputedStyle(document.body).fontFamily,
    fontSize: '14px',
    background: toHex(background),
    textColor: foreground,
    titleColor: foreground,
    lineColor: mutedForeground,
    primaryColor: secondary,
    primaryTextColor: foreground,
    primaryBorderColor: primary,
    secondaryColor: color('accent'),
    secondaryTextColor: foreground,
    secondaryBorderColor: border,
    tertiaryColor: color('card'),
    tertiaryTextColor: foreground,
    tertiaryBorderColor: border,
    mainBkg: secondary,
    nodeBorder: primary,
    nodeTextColor: foreground,
    clusterBkg: muted,
    clusterBorder: border,
    edgeLabelBackground: toHex(background),
    noteBkgColor: muted,
    noteTextColor: foreground,
    noteBorderColor: border,
    actorBkg: secondary,
    actorBorder: primary,
    actorTextColor: foreground,
    actorLineColor: mutedForeground,
    signalColor: foreground,
    signalTextColor: foreground,
    labelBoxBkgColor: secondary,
    labelBoxBorderColor: border,
    labelTextColor: foreground,
    loopTextColor: foreground,
    activationBkgColor: muted,
    activationBorderColor: border,
    sequenceNumberColor: color('primary-foreground'),
    pie1: color('chart-1'),
    pie2: color('chart-2'),
    pie3: color('chart-3'),
    pie4: color('chart-4'),
    pie5: color('chart-5'),
    // Faded slices would not match the legend.
    pieOpacity: '1',
    pieStrokeColor: toHex(background),
    pieOuterStrokeColor: border,
    pieTitleTextColor: foreground,
    pieLegendTextColor: foreground,
  };
}

/** Relative luminance (0..1) of an `rgb(r, g, b)` or `#rrggbb` string. */
function colorLuminance(color: string): number | undefined {
  let r: number;
  let g: number;
  let b: number;
  const rgb = color.match(/rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)/);
  if (rgb) {
    r = Number(rgb[1]) / 255;
    g = Number(rgb[2]) / 255;
    b = Number(rgb[3]) / 255;
  } else {
    const hex = color.match(/^#([0-9a-f]{6})$/i);
    if (!hex) {
      return undefined;
    }
    const n = Number.parseInt(hex[1]!, 16);
    r = ((n >> 16) & 255) / 255;
    g = ((n >> 8) & 255) / 255;
    b = (n & 255) / 255;
  }
  const linear = (c: number) => c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  return 0.2126 * linear(r) + 0.7152 * linear(g) + 0.0722 * linear(b);
}

/**
 * Keeps wide diagrams readable on narrow screens (scrolls instead of shrinking
 * past 55% scale) and ensures pie slice percentage labels contrast with each slice.
 */
function enhanceSvg(container: HTMLElement) {
  const svg = container.querySelector('svg');
  if (!svg) {
    return;
  }
  const viewBox = svg.getAttribute('viewBox')?.trim().split(/[\s,]+/).map(Number);
  const vbWidth = viewBox && viewBox.length === 4 ? viewBox[2] : undefined;
  if (vbWidth && Number.isFinite(vbWidth) && vbWidth > 0) {
    svg.style.minWidth = `${Math.round(vbWidth * 0.55)}px`;
  }

  const slices = svg.querySelectorAll<SVGElement>('.pieCircle');
  const labels = svg.querySelectorAll<SVGElement>('text.slice');
  if (slices.length && slices.length === labels.length) {
    slices.forEach((slice, index) => {
      const fill = getComputedStyle(slice).fill || slice.getAttribute('fill') || '';
      const lum = colorLuminance(fill);
      if (lum !== undefined) {
        labels[index]!.style.fill = lum > 0.35 ? '#09090b' : '#fafafa';
      }
    });
  }
}

async function render() {
  if (!source.value) {
    return;
  }

  const current = ++renderCount;
  const id = `${renderId}-${current}`;
  if (state.value !== 'rendered') {
    state.value = 'loading';
  }

  const task = renderQueue.then(async () => {
    if (current !== renderCount) {
      return;
    }
    try {
      const mermaid = await loadMermaid();
      if (current !== renderCount) {
        return;
      }
      mermaid.initialize({
        startOnLoad: false,
        securityLevel: 'strict',
        suppressErrorRendering: true,
        theme: 'base',
        themeVariables: readThemeVariables(),
        // Flat shapes, like the rest of the shadcn surfaces.
        themeCSS: '.node rect, .node polygon, .node circle, .node path, rect.actor { filter: none !important; }',
      });
      const { svg } = await mermaid.render(id, source.value);
      // A newer render (theme change, new code) superseded this one.
      if (current !== renderCount || !output.value) {
        return;
      }
      output.value.innerHTML = svg;
      state.value = 'rendered';
      await nextTick();
      if (current === renderCount && output.value) {
        enhanceSvg(output.value);
      }
    } catch (cause) {
      if (current !== renderCount) {
        return;
      }
      error.value = cause instanceof Error ? cause.message : String(cause);
      state.value = 'error';
    } finally {
      // Mermaid leaves its scratch nodes in `<body>` when parsing fails. The rendered SVG
      // carries the same id, so only nodes outside this diagram are removed.
      for (const scratchId of [id, `d${id}`]) {
        const node = document.getElementById(scratchId);
        if (node && !root.value?.contains(node)) {
          node.remove();
        }
      }
    }
  });

  renderQueue = task.catch(() => {});
  await task;
}

let visibilityObserver: IntersectionObserver | undefined;
let themeObserver: MutationObserver | undefined;
let themeTimer: ReturnType<typeof setTimeout> | undefined;

function themeSignature() {
  const html = document.documentElement;
  return `${html.classList.contains('dark')}|${html.dataset.theme ?? ''}`;
}

function watchTheme() {
  // Color mode and `data-theme` live on `<html>`, whoever changes them.
  let signature = themeSignature();
  themeObserver = new MutationObserver(() => {
    const next = themeSignature();
    if (next === signature) {
      return;
    }
    signature = next;
    clearTimeout(themeTimer);
    themeTimer = setTimeout(render, 50);
  });
  themeObserver.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['class', 'data-theme'],
  });
}

onMounted(() => {
  if (!root.value) {
    return;
  }
  visibilityObserver = new IntersectionObserver((entries) => {
    if (!entries.some(entry => entry.isIntersecting)) {
      return;
    }
    visibilityObserver?.disconnect();
    visibilityObserver = undefined;
    watchTheme();
    render();
  }, { rootMargin: '200px 0px' });
  visibilityObserver.observe(root.value);
});

watch(source, () => {
  if (state.value !== 'idle') {
    render();
  }
});

onBeforeUnmount(() => {
  visibilityObserver?.disconnect();
  themeObserver?.disconnect();
  clearTimeout(themeTimer);
  renderCount++;
});
</script>
