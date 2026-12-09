---
title: 快捷键
icon: lucide:keyboard
badges:
  - value: 已弃用
    type: warning
  - value: 源代码
    icon: lucide:code
    to: https://github.com/ZTL-UwU/shadcn-docs-nuxt/blob/v2/layer/app/components/content/Shortcut.vue
    target: _blank
---

::callout{to="/components/docs/kbd"}
`:shortcut`{lang="mdc"} 是 `:kbd`{lang="mdc"} 的已弃用别名. 它仍然可以渲染, 并会在开发环境中输出警告.
::

```mdc
<!-- v1 -->
:shortcut{value="meta"} :shortcut{value="K"}

<!-- v2 -->
:kbd{value="meta"} :kbd{value="K"}
```
