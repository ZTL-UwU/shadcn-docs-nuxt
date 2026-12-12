import type { MaybeRefOrGetter } from 'vue';
import { useEventListener, useResizeObserver } from '@vueuse/core';

function arraysEqual(a: string[], b: string[]): boolean {
  if (a.length !== b.length) {
    return false;
  }
  for (let i = 0; i < a.length; i++) {
    if (a[i] !== b[i]) {
      return false;
    }
  }
  return true;
}

/**
 * Tracks which headings of the current page are on screen.
 *
 * Instead of keeping `IntersectionObserver` bindings alive (which go stale
 * when the page body is replaced on client navigation), it resolves headings
 * on mount/resize/route changes and measures their positions on each animation
 * frame after a scroll. Each heading owns the section that runs until the next
 * heading, so long sections and fast scrolls never leave the TOC blank.
 *
 * - `activeId`: the section crossing the reading line (just below the sticky
 *   chrome, taken from the heading's `scroll-margin-top`).
 * - `visibleIds`: every section that overlaps the viewport, in document order.
 */
export function useScrollspy(ids: MaybeRefOrGetter<string[]>) {
  const activeId = ref<string>();
  const visibleIds = ref<string[]>([]);

  if (import.meta.server) {
    return { activeId, visibleIds, refresh: () => {} };
  }

  const route = useRoute();
  let frame = 0;
  let dirty = true;
  let elements: HTMLElement[] = [];
  let container: Element | null = null;
  let readingLine = 8;

  function resolveTargets() {
    dirty = false;
    elements = [];
    for (const id of toValue(ids)) {
      const element = document.getElementById(id);
      if (element) {
        elements.push(element);
      }
    }
    const first = elements[0];
    if (!first) {
      container = null;
      readingLine = 8;
      return;
    }
    readingLine = (Number.parseFloat(getComputedStyle(first).scrollMarginTop) || 0) + 8;
    container = first.closest('.docs-content');
  }

  function measure() {
    if (dirty || (elements.length > 0 && !elements[0]!.isConnected)) {
      resolveTargets();
    }

    if (!elements.length) {
      if (activeId.value !== undefined) {
        activeId.value = undefined;
      }
      if (visibleIds.value.length) {
        visibleIds.value = [];
      }
      return;
    }

    const viewportBottom = window.innerHeight;
    const contentBottom = container
      ? container.getBoundingClientRect().bottom
      : document.documentElement.getBoundingClientRect().bottom;
    const tops = elements.map(element => element.getBoundingClientRect().top);
    const scrolledToBottom = window.scrollY > 0
      && Math.ceil(window.scrollY + viewportBottom) >= document.documentElement.scrollHeight - 2;

    let active = -1;
    for (let index = 0; index < tops.length; index++) {
      if (tops[index]! <= readingLine) {
        active = index;
      }
    }
    if (scrolledToBottom) {
      // The last sections may be too short to ever reach the reading line.
      for (let index = tops.length - 1; index > active; index--) {
        if (tops[index]! < viewportBottom) {
          active = index;
          break;
        }
      }
    }

    const visible: string[] = [];
    for (let index = 0; index < elements.length; index++) {
      const start = tops[index]!;
      const end = tops[index + 1] ?? contentBottom;
      if (start < viewportBottom && end > readingLine) {
        visible.push(elements[index]!.id);
      }
    }

    const nextActive = active >= 0 ? elements[active]!.id : undefined;
    if (nextActive !== activeId.value) {
      activeId.value = nextActive;
    }
    if (!arraysEqual(visible, visibleIds.value)) {
      visibleIds.value = visible;
    }
  }

  function refresh() {
    if (frame) {
      return;
    }
    frame = requestAnimationFrame(() => {
      frame = 0;
      measure();
    });
  }

  function invalidateAndRefresh() {
    dirty = true;
    refresh();
  }

  useEventListener(window, 'scroll', refresh, { passive: true });
  useEventListener(window, 'resize', invalidateAndRefresh, { passive: true });
  // Images and lazy components change the layout after the first measure.
  useResizeObserver(() => document.body, invalidateAndRefresh);

  watch(
    () => [toValue(ids).join('\n'), route.path],
    () => {
      dirty = true;
      nextTick(refresh);
    },
    { flush: 'post' },
  );

  onMounted(invalidateAndRefresh);
  onBeforeUnmount(() => {
    if (frame) {
      cancelAnimationFrame(frame);
    }
  });

  return { activeId, visibleIds, refresh: invalidateAndRefresh };
}
