import type { MaybeRefOrGetter } from 'vue';
import { useEventListener, useResizeObserver } from '@vueuse/core';

/**
 * Tracks which headings of the current page are on screen.
 *
 * Instead of keeping `IntersectionObserver` bindings alive (which go stale
 * when the page body is replaced on client navigation), it measures the
 * headings by id on every animation frame that follows a scroll, a resize or
 * a change of `ids`. Each heading owns the section that runs until the next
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

  function measure() {
    const elements = toValue(ids)
      .map(id => document.getElementById(id))
      .filter((element): element is HTMLElement => !!element);

    if (!elements.length) {
      activeId.value = undefined;
      visibleIds.value = [];
      return;
    }

    const first = elements[0]!;
    const readingLine = (Number.parseFloat(getComputedStyle(first).scrollMarginTop) || 0) + 8;
    const viewportBottom = window.innerHeight;
    const container = first.closest('.docs-content');
    const contentBottom = container
      ? container.getBoundingClientRect().bottom
      : document.documentElement.getBoundingClientRect().bottom;
    const tops = elements.map(element => element.getBoundingClientRect().top);
    const scrolledToBottom = window.scrollY > 0
      && Math.ceil(window.scrollY + window.innerHeight) >= document.documentElement.scrollHeight - 2;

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

    activeId.value = active >= 0 ? elements[active]!.id : undefined;
    if (visible.join('\n') !== visibleIds.value.join('\n')) {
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

  useEventListener(window, 'scroll', refresh, { passive: true });
  useEventListener(window, 'resize', refresh, { passive: true });
  // Images and lazy components change the layout after the first measure.
  useResizeObserver(() => document.body, refresh);

  watch(
    () => [toValue(ids).join('\n'), route.path],
    () => nextTick(refresh),
    { flush: 'post' },
  );

  onMounted(refresh);
  onBeforeUnmount(() => {
    if (frame) {
      cancelAnimationFrame(frame);
    }
  });

  return { activeId, visibleIds, refresh };
}
