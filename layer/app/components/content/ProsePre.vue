<template>
  <LazyMermaidRenderer
    v-if="language === 'mermaid'"
    :code="code"
  />
  <figure
    v-else
    v-bind="$attrs"
    data-slot="code-block"
    :data-language="language || undefined"
    :data-embedded="embedded || undefined"
    :class="cn(
      'group/code relative overflow-hidden text-sm',
      !embedded && 'my-6 rounded-xl border border-border bg-muted/40',
    )"
  >
    <figcaption
      v-if="filename && !embedded"
      data-slot="code-header"
      class="flex h-10 items-center gap-2 border-b border-border pr-1.5 pl-4 text-[0.8125rem] text-muted-foreground"
    >
      <Icon
        :name="icon"
        class="size-4 shrink-0"
        aria-hidden="true"
      />
      <span class="min-w-0 flex-1 truncate font-medium text-foreground">{{ filename }}</span>
      <CodeCopy
        v-if="showCopy"
        :code="code"
      />
    </figcaption>
    <CodeCopy
      v-else-if="showCopy && !embedded"
      :code="code"
      class="absolute top-2 right-2 z-10 bg-muted/80 backdrop-blur-sm"
    />

    <div
      data-slot="code-body"
      class="relative"
      :class="[collapsed ? 'overflow-hidden' : 'overflow-auto', collapsible && expanded && 'pb-14']"
      :style="bodyStyle"
      :tabindex="0"
    >
      <pre
        :class="cn('prose-pre', props.class, lineNumbers && 'line-numbers', showCopy && !filename && !embedded && 'has-copy')"
        :style="lineNumberStyle"
      ><slot><code><span
        v-for="(line, index) in code.split('\n')"
        :key="index"
        class="line"
      >{{ line }}</span></code></slot></pre>
    </div>

    <div
      v-if="collapsible"
      data-slot="code-collapse-toggle"
      class="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex h-16 items-center justify-center"
      :class="collapsed && 'bg-linear-to-t from-muted to-transparent'"
    >
      <UiButton
        type="button"
        variant="outline"
        size="sm"
        class="pointer-events-auto bg-background dark:bg-card dark:hover:bg-muted"
        :aria-expanded="expanded"
        @click="expanded = !expanded"
      >
        <Icon
          name="lucide:chevron-down"
          class="size-3.5 transition-transform"
          :class="{ 'rotate-180': expanded }"
        />
        {{ expanded ? t('code.collapse') : t('code.expand') }}
      </UiButton>
    </div>
  </figure>
</template>

<script setup lang="ts">
import { cn } from '../../lib/utils';
import { parseCodeMeta } from '../../utils/mdcSlots';

defineOptions({ inheritAttrs: false });

const props = withDefaults(defineProps<{
  code?: string;
  language?: string | null;
  filename?: string | null;
  highlights?: number[];
  meta?: string | null;
  class?: string | null;
  /** Hide the copy button (`false`). Meta `no-copy` does the same. */
  copy?: boolean;
  /** Set by CodeGroup / CodeTree: drop the frame, header and copy button they draw. */
  embedded?: boolean;
}>(), {
  code: '',
  language: null,
  filename: null,
  highlights: () => [],
  meta: null,
  class: null,
  copy: true,
  embedded: false,
});

const { t } = useShadcnDocsI18n();
const { getFileIcon } = useFileIcon();

const params = computed(() => parseCodeMeta(props.meta));

const icon = computed(() => {
  const custom = params.value.get('icon');
  return typeof custom === 'string' ? custom : getFileIcon(props.filename, props.language);
});

const lineNumbers = computed(() => params.value.has('line-numbers') || params.value.has('lineNumbers'));
const lineNumberStyle = computed(() => {
  if (!lineNumbers.value) {
    return undefined;
  }
  const lineCount = props.code.replace(/\n$/, '').split('\n').length;
  return { '--line-number-width': `${Math.max(2, String(lineCount).length)}ch` };
});
const showCopy = computed(() => props.copy !== false && !params.value.has('no-copy'));

const height = computed(() => {
  const value = Number.parseInt(String(params.value.get('height') ?? ''), 10);
  return Number.isFinite(value) && value > 0 ? value : undefined;
});

const collapsible = computed(() => params.value.has('collapse'));
const expanded = ref(false);
const collapsed = computed(() => collapsible.value && !expanded.value);

const bodyStyle = computed(() => {
  if (collapsible.value) {
    return expanded.value ? undefined : { maxHeight: `${height.value ?? 200}px` };
  }
  return height.value ? { maxHeight: `${height.value}px` } : undefined;
});
</script>

<style>
.prose-pre {
  margin: 0;
  width: max-content;
  min-width: 100%;
  padding-block: 0.875rem;
  background: transparent !important;
  font-family: var(--font-mono);
  font-size: 0.8125rem;
  line-height: 1.7;
  tab-size: 2;
}

.prose-pre > code {
  display: block;
  counter-reset: line;
  font-family: inherit;
}

.prose-pre > code > :not(.line) {
  padding-inline: 1rem;
}

/* Unhighlighted blocks (no language) render bare text inside <code>, with no
   .line spans for the rule above to pad, so pad the <code> itself. */
.prose-pre > code:not(:has(> *)) {
  padding-inline: 1rem;
}

.prose-pre.has-copy > code:not(:has(> *)) {
  padding-right: 3rem;
}

.prose-pre .line {
  display: block;
  min-height: 1lh;
  padding-inline: 1rem;
}

/* Keep long lines clear of the floating copy button. Padding goes on the lines,
   not the <pre>, so highlighted/diff line backgrounds still reach the right edge. */
.prose-pre.has-copy > code > :not(.line),
.prose-pre.has-copy .line {
  padding-right: 3rem;
}

.prose-pre.line-numbers .line::before {
  counter-increment: line;
  content: counter(line);
  display: inline-block;
  width: var(--line-number-width, 2ch);
  margin-right: 1.25rem;
  text-align: right;
  color: var(--muted-foreground);
  opacity: 0.6;
  user-select: none;
}

/* `!important` beats the dark-mode `.shiki span` background reset in docs.css. */
.prose-pre .line.highlight,
.prose-pre .line.highlighted {
  background: color-mix(in oklab, var(--foreground) 6%, transparent) !important;
  box-shadow: inset 2px 0 0 color-mix(in oklab, var(--foreground) 35%, transparent);
}

.prose-pre .line.highlighted.error {
  background: color-mix(in oklab, var(--destructive) 12%, transparent) !important;
  box-shadow: inset 2px 0 0 var(--destructive);
}

.prose-pre .line.highlighted.warning {
  background: oklch(0.8 0.16 80 / 0.14) !important;
  box-shadow: inset 2px 0 0 oklch(0.75 0.16 75);
}

.prose-pre .line.diff.add {
  background: oklch(0.72 0.17 150 / 0.14) !important;
  box-shadow: inset 2px 0 0 oklch(0.65 0.17 150);
}

.prose-pre .line.diff.remove {
  background: color-mix(in oklab, var(--destructive) 12%, transparent) !important;
  box-shadow: inset 2px 0 0 var(--destructive);
  opacity: 0.75;
}

.prose-pre.has-focused .line:not(.focused) {
  opacity: 0.6;
  filter: blur(0.08rem);
  transition: opacity 0.2s, filter 0.2s;
}

[data-slot="code-block"]:hover .prose-pre.has-focused .line:not(.focused),
[data-slot="code-block"]:focus-within .prose-pre.has-focused .line:not(.focused) {
  opacity: 1;
  filter: none;
}
</style>
