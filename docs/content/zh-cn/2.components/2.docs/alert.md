---
title: 提示
icon: lucide:triangle-alert
badges:
  - value: 已弃用
    type: warning
  - value: 源代码
    icon: lucide:code
    to: https://github.com/ZTL-UwU/shadcn-docs-nuxt/blob/v2/layer/app/components/content/Alert.vue
    target: _blank
---

::callout{to="/components/docs/callout"}
`::alert`{lang="mdc"} 是 `::callout`{lang="mdc"} 的已弃用别名. 它仍然可以渲染, 并会在开发环境中输出警告.
::

## 迁移

| v1 | v2 |
| --- | --- |
| `::alert`{lang="mdc"} | `::callout`{lang="mdc"} |
| `::alert{type="info"}`{lang="mdc"} / `::alert{type="note"}`{lang="mdc"} | `::callout{color="info"}`{lang="mdc"} 或 `::note`{lang="mdc"} |
| `::alert{type="success"}`{lang="mdc"} | `::callout{color="success"}`{lang="mdc"} 或 `::tip`{lang="mdc"} |
| `::alert{type="warning"}`{lang="mdc"} | `::callout{color="warning"}`{lang="mdc"} 或 `::warning`{lang="mdc"} |
| `::alert{type="danger"}`{lang="mdc"} | `::callout{color="error"}`{lang="mdc"} 或 `::caution`{lang="mdc"} |
| `::alert{type="example"}`{lang="mdc"} | `::callout{color="primary"}`{lang="mdc"} |
| `::alert{type="secondary"}`{lang="mdc"} | `::callout{color="secondary"}`{lang="mdc"} |
