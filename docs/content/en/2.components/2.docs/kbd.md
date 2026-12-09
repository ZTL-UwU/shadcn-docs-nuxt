---
title: Kbd
icon: lucide:keyboard
badges:
  - value: Source
    icon: lucide:code
    to: https://github.com/ZTL-UwU/shadcn-docs-nuxt/blob/v2/layer/app/components/content/ProseKbd.vue
    target: _blank
  - value: 2.0.0
---

## Usage

::stack
::div{class="p-4"}
  :kbd{value="meta"} :kbd{value="K"} :br
  :kbd{value="xs" size="xs"} :kbd{value="sm"} :kbd{value="md" size="md"}
::
```mdc
:kbd{value="meta"} :kbd{value="K"}

:kbd{value="xs" size="xs"} :kbd{value="sm"} :kbd{value="md" size="md"}
```
::

You can put `meta` in the `value` field to automatically display either :kbd{value="⌘"} or :kbd{value="Ctrl"} based on the platform. `ctrl`, `alt`, `shift`, `enter`, `esc`, `tab` and the arrow keys (`up`, `down`, `left`, `right`) are shown as the platform's symbol or name too.

## Props

::field-group
  :field{name="value" type="string"}[Text in the shortcut]
  :field{name="size" type="'xs' | 'sm' | 'md'" default-value="'sm'"}
::
