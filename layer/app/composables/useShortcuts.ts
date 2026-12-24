import type { MaybeRefOrGetter } from 'vue';
import { useEventListener } from '@vueuse/core';

export interface ShortcutConfig {
  handler: (event: KeyboardEvent) => void;
  usingInput?: boolean;
}

export type ShortcutsMap = Record<string, ShortcutConfig | ((event: KeyboardEvent) => void)>;

/** Elements that use plain letter keys themselves: text fields, and menus or lists with type-ahead. */
function isTypingTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) {
    return false;
  }
  const tagName = target.tagName;
  return tagName === 'INPUT'
    || tagName === 'TEXTAREA'
    || tagName === 'SELECT'
    || target.isContentEditable
    || !!target.closest('[role="menu"], [role="listbox"], [role="combobox"], [role="textbox"]');
}

function matchesKey(key: string, event: KeyboardEvent): boolean {
  // Browser autofill fires `keydown` events without a `key`.
  const pressed = event.key?.toLowerCase();
  if (!pressed) {
    return false;
  }
  // Non-Latin layouts (Cyrillic, Korean…) report their own letter, so use the physical key there.
  return pressed === key || (/[^\0-\x7F]/.test(pressed) && event.code.toLowerCase() === `key${key}`);
}

/** `event.target` is retargeted to the host element of a shadow root, such as Nuxt Studio's editor. */
function getEventTarget(event: KeyboardEvent): EventTarget | null {
  return event.composedPath()[0] ?? event.target;
}

function matchesShortcut(shortcut: string, event: KeyboardEvent): boolean {
  const parts = shortcut.toLowerCase().split('_').filter(Boolean);
  if (!parts.length) {
    return false;
  }

  const key = parts[parts.length - 1]!;
  const modifiers = new Set(parts.slice(0, -1));

  const wantsMeta = modifiers.has('meta') || modifiers.has('cmd');
  const wantsCtrl = modifiers.has('ctrl');
  const wantsShift = modifiers.has('shift');
  const wantsAlt = modifiers.has('alt');

  const hasMetaOrCtrl = wantsMeta ? (event.metaKey || event.ctrlKey) : !event.metaKey;
  const hasCtrl = wantsCtrl ? event.ctrlKey : (wantsMeta ? true : !event.ctrlKey);
  const hasShift = wantsShift ? event.shiftKey : !event.shiftKey;
  const hasAlt = wantsAlt ? event.altKey : !event.altKey;

  return hasMetaOrCtrl && hasCtrl && hasShift && hasAlt && matchesKey(key, event);
}

/**
 * Registers keyboard shortcuts (e.g. `'d'`, `'meta_k'`) using VueUse.
 * Ignores keystrokes when focus is inside form inputs unless `usingInput: true`.
 */
export function useShortcuts(shortcuts: MaybeRefOrGetter<ShortcutsMap>) {
  if (!import.meta.client) {
    return;
  }

  useEventListener(window, 'keydown', (event: KeyboardEvent) => {
    const map = toValue(shortcuts);
    if (!map || event.defaultPrevented || event.isComposing) {
      return;
    }

    for (const [combo, entry] of Object.entries(map)) {
      if (!matchesShortcut(combo, event)) {
        continue;
      }

      const config = typeof entry === 'function' ? { handler: entry } : entry;
      if (!config.usingInput && isTypingTarget(getEventTarget(event))) {
        continue;
      }

      event.preventDefault();
      // Holding the keys down must not toggle over and over.
      if (!event.repeat) {
        config.handler(event);
      }
      break;
    }
  });
}
