import type { MaybeRefOrGetter, Slot, VNode, VNodeArrayChildren } from 'vue';
import { camelize, cloneVNode, Comment, computed, Fragment, isVNode, onMounted, ref, Text, toValue } from 'vue';

/**
 * Slot introspection for MDC container components (Tabs, CodeGroup, CodeTree).
 *
 * MDC renders every child of a container as a vnode: native tags as strings,
 * components as (async-wrapped) component vnodes whose props mirror the
 * markdown attributes. Everything here reads vnode props only, so the result
 * is the same during SSR and hydration. Call these helpers from render (a
 * template expression or a computed first read in render), never from setup:
 * Vue warns when a slot runs outside render.
 */

export interface MdcSlotItem {
  /** Position in the slot, as a string so it can drive `Tabs` values. */
  value: string;
  index: number;
  label: string;
  icon?: string;
  /** True for fenced code blocks (`ProsePre`). */
  isCode: boolean;
  /** Raw code of a code block. */
  code?: string;
  language?: string;
  filename?: string;
  props: Record<string, unknown>;
  vnode: VNode;
}

/** Flattens fragments and drops comments and whitespace-only text. */
export function flattenSlotNodes(nodes: VNodeArrayChildren | VNode | null | undefined): VNode[] {
  const result: VNode[] = [];
  const visit = (node: unknown) => {
    if (Array.isArray(node)) {
      node.forEach(visit);
      return;
    }
    if (!isVNode(node) || node.type === Comment) {
      return;
    }
    if (node.type === Fragment) {
      visit(node.children);
      return;
    }
    if (node.type === Text && !String(node.children ?? '').trim()) {
      return;
    }
    result.push(node);
  };
  visit(nodes);
  return result;
}

/** Vnode props with camelCased keys (`default-value` becomes `defaultValue`). */
export function getVNodeProps(vnode: VNode): Record<string, unknown> {
  const props: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(vnode.props ?? {})) {
    props[camelize(key)] = value;
  }
  return props;
}

/**
 * The MDC tag (`pre`, `tabs-item`, `div`…) or component name behind a vnode.
 * MDC stores the markdown tag on the resolved component as `tag`.
 */
export function getVNodeTag(vnode: VNode): string | undefined {
  const type = vnode.type as unknown;
  if (typeof type === 'string') {
    return type;
  }
  if (!type || typeof type !== 'object') {
    return undefined;
  }
  const component = type as { tag?: unknown; __name?: string; name?: string; __asyncResolved?: { __name?: string; name?: string } };
  if (typeof component.tag === 'string') {
    return component.tag;
  }
  return component.__asyncResolved?.__name ?? component.__name ?? component.name;
}

export function isCodeBlockVNode(vnode: VNode): boolean {
  const props = vnode.props;
  if (!props || typeof props.code !== 'string') {
    return false;
  }
  const tag = getVNodeTag(vnode);
  return tag === 'pre' || tag === 'ProsePre' || 'language' in props || 'filename' in props;
}

/** Reads the items of a container slot (one per direct child). */
export function extractSlotItems(slot: Slot | undefined): MdcSlotItem[] {
  if (!slot) {
    return [];
  }
  return flattenSlotNodes(slot()).map((vnode, index) => {
    const props = getVNodeProps(vnode);
    const isCode = isCodeBlockVNode(vnode);
    const filename = typeof props.filename === 'string' ? props.filename : undefined;
    const language = typeof props.language === 'string' ? props.language : undefined;
    const label = typeof props.label === 'string' && props.label
      ? props.label
      : filename || (isCode ? language || 'text' : `Tab ${index + 1}`);
    return {
      value: String(index),
      index,
      label,
      icon: typeof props.icon === 'string' ? props.icon : undefined,
      isCode,
      code: isCode ? String(props.code) : undefined,
      language,
      filename,
      props,
      vnode,
    };
  });
}

/**
 * Clones an item vnode for rendering inside a container.
 * With `embedCode`, code blocks get `embedded` (no frame, header or copy
 * button: the container draws them). Native elements lose the `label` and
 * `icon` attributes that only served as tab metadata.
 */
export function renderSlotItem(item: MdcSlotItem, options: { embedCode?: boolean; props?: Record<string, unknown> } = {}): VNode {
  const extraProps = options.props ?? {};
  if (item.isCode && options.embedCode !== false) {
    return cloneVNode(item.vnode, { embedded: true, ...extraProps });
  }
  if (typeof item.vnode.type === 'string') {
    return cloneVNode(item.vnode, { label: null, icon: null, ...extraProps });
  }
  return Object.keys(extraProps).length ? cloneVNode(item.vnode, extraProps) : item.vnode;
}

/** Removes Shiki notation comments (`// [!code ++]` …) so copied code is clean. */
export function stripCodeNotations(code: string): string {
  return code
    .split('\n')
    .map((line) => {
      if (!line.includes('[!code')) {
        return line;
      }
      const cleaned = line.replace(/\[!code [^\]]+\]/g, '').trimEnd();
      // Drop a comment left empty once its notations are gone.
      return cleaned.replace(/\s*(?:\/\/|[#;%]|--|<!--|\/\*|\{\/\*)(?: *(?:-->|\*\/\}|\*\/))?$/, '');
    })
    .join('\n');
}

/** Parses fenced-code meta such as `height=150 collapse icon=lucide:code`. */
export function parseCodeMeta(meta: string | null | undefined): Map<string, string | true> {
  const params = new Map<string, string | true>();
  for (const token of (meta ?? '').split(/\s+/)) {
    if (!token) {
      continue;
    }
    const separator = token.indexOf('=');
    if (separator === -1) {
      params.set(token, true);
    } else {
      params.set(token.slice(0, separator), token.slice(separator + 1).replace(/^["']|["']$/g, ''));
    }
  }
  return params;
}

const warned = new Set<string>();

/** Prints a v1 alias deprecation once per alias, in development only. */
export function warnDeprecated(id: string, message: string) {
  if (!import.meta.dev || warned.has(id)) {
    return;
  }
  warned.add(id);
  console.warn(`[shadcn-docs] ${message}`);
}

const SYNC_COOKIE = 'shadcn-docs-tabs';

/**
 * A tab selection shared by every container with the same `sync` scope.
 * State lives in `useState` (SSR-consistent) and persists in a cookie, so
 * a server render already shows the stored tab. Static builds have no
 * request cookie; the stored value is then applied after mount.
 */
export function useSyncedTab(scope: MaybeRefOrGetter<string | undefined>) {
  const local = ref<string>();
  const cookie = useCookie<Record<string, string> | null>(SYNC_COOKIE, {
    maxAge: 60 * 60 * 24 * 365,
    sameSite: 'lax',
  });
  const state = useState<Record<string, string>>(SYNC_COOKIE, () => ({ ...cookie.value }));

  onMounted(() => {
    const key = toValue(scope);
    const stored = key ? cookie.value?.[key] : undefined;
    if (key && stored && state.value[key] !== stored) {
      state.value = { ...state.value, [key]: stored };
    }
  });

  return computed<string | undefined>({
    get: () => {
      const key = toValue(scope);
      return key ? state.value[key] : local.value;
    },
    set: (value) => {
      const key = toValue(scope);
      if (!key || value === undefined) {
        local.value = value;
        return;
      }
      state.value = { ...state.value, [key]: value };
      cookie.value = { ...cookie.value, [key]: value };
    },
  });
}

export type ProseColor = 'neutral' | 'primary' | 'secondary' | 'success' | 'info' | 'warning' | 'error';

/**
 * Semantic color classes shared by Callout, Badge, Card and inline code.
 * Neutral, primary, secondary and error map to theme tokens; info, success
 * and warning have no shadcn token, so they use low-opacity tints that read
 * the same in both color modes.
 */
export const proseColorClasses: Record<ProseColor, { surface: string; icon: string; soft: string }> = {
  neutral: {
    surface: 'border-border bg-muted/40',
    icon: 'text-muted-foreground',
    soft: 'bg-muted text-foreground',
  },
  primary: {
    surface: 'border-primary/20 bg-primary/5',
    icon: 'text-primary',
    soft: 'bg-primary/10 text-primary',
  },
  secondary: {
    surface: 'border-border bg-secondary/70',
    icon: 'text-secondary-foreground',
    soft: 'bg-secondary text-secondary-foreground',
  },
  success: {
    surface: 'border-emerald-500/25 bg-emerald-500/5',
    icon: 'text-emerald-600 dark:text-emerald-400',
    soft: 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400',
  },
  info: {
    surface: 'border-sky-500/25 bg-sky-500/5',
    icon: 'text-sky-600 dark:text-sky-400',
    soft: 'bg-sky-500/10 text-sky-700 dark:text-sky-400',
  },
  warning: {
    surface: 'border-amber-500/30 bg-amber-500/5',
    icon: 'text-amber-600 dark:text-amber-400',
    soft: 'bg-amber-500/10 text-amber-700 dark:text-amber-400',
  },
  error: {
    surface: 'border-destructive/30 bg-destructive/5',
    icon: 'text-destructive',
    soft: 'bg-destructive/10 text-destructive',
  },
};

export function resolveProseColor(color: string | undefined, fallback: ProseColor = 'neutral'): ProseColor {
  return color && color in proseColorClasses ? color as ProseColor : fallback;
}

/** True for `https://…` and protocol-relative links. */
export function isExternalLink(to: string | undefined | null): boolean {
  return /^(?:[a-z][a-z\d+.-]*:)?\/\//i.test(to ?? '');
}

/**
 * Localizes a site-absolute path (`/guide` becomes `/zh-cn/guide` on Chinese
 * pages). Anchors, relative paths, URLs and already-prefixed paths pass through.
 */
export function useLocalizedLink(to: MaybeRefOrGetter<string | undefined | null>) {
  const { localePath, locales } = useShadcnDocsI18n();
  return computed(() => {
    const href = toValue(to) ?? undefined;
    if (!href || !href.startsWith('/') || href.startsWith('//')) {
      return href;
    }
    const prefixed = locales.some(locale => href === `/${locale.code}` || (href.startsWith(`/${locale.code}`) && /^[/?#]/.test(href.slice(locale.code.length + 1))));
    return prefixed ? href : localePath(href);
  });
}
