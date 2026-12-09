---
title: Alert
icon: lucide:triangle-alert
badges:
  - value: Deprecated
    type: warning
  - value: Source
    icon: lucide:code
    to: https://github.com/ZTL-UwU/shadcn-docs-nuxt/blob/v2/layer/app/components/content/Alert.vue
    target: _blank
---

::callout{to="/components/docs/callout"}
`::alert`{lang="mdc"} is a deprecated alias to `::callout`{lang="mdc"}. It still renders, and prints a warning in development.
::

## Migrating

| v1 | v2 |
| --- | --- |
| `::alert`{lang="mdc"} | `::callout`{lang="mdc"} |
| `::alert{type="info"}`{lang="mdc"} / `::alert{type="note"}`{lang="mdc"} | `::callout{color="info"}`{lang="mdc"} or `::note`{lang="mdc"} |
| `::alert{type="success"}`{lang="mdc"} | `::callout{color="success"}`{lang="mdc"} or `::tip`{lang="mdc"} |
| `::alert{type="warning"}`{lang="mdc"} | `::callout{color="warning"}`{lang="mdc"} or `::warning`{lang="mdc"} |
| `::alert{type="danger"}`{lang="mdc"} | `::callout{color="error"}`{lang="mdc"} or `::caution`{lang="mdc"} |
| `::alert{type="example"}`{lang="mdc"} | `::callout{color="primary"}`{lang="mdc"} |
| `::alert{type="secondary"}`{lang="mdc"} | `::callout{color="secondary"}`{lang="mdc"} |
