---
title: Shortcut
icon: lucide:keyboard
badges:
  - value: Deprecated
    type: warning
  - value: Source
    icon: lucide:code
    to: https://github.com/ZTL-UwU/shadcn-docs-nuxt/blob/v2/layer/app/components/content/Shortcut.vue
    target: _blank
---

::callout{to="/components/docs/kbd"}
`:shortcut`{lang="mdc"} is a deprecated alias to `:kbd`{lang="mdc"}. It still renders, and prints a warning in development.
::

```mdc
<!-- v1 -->
:shortcut{value="meta"} :shortcut{value="K"}

<!-- v2 -->
:kbd{value="meta"} :kbd{value="K"}
```
