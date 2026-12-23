---
title: 阅读更多
icon: lucide:bookmark
badges:
  - value: undocs
    to: https://undocs.pages.dev/guide/components#read-more
    target: _blank
  - value: 源代码
    icon: lucide:code
    to: https://github.com/ZTL-UwU/shadcn-docs-nuxt/blob/v2/layer/app/components/content/ReadMore.vue
    target: _blank
---

## 使用

::code-preview
  :read-more{to="/getting-started/writing/markdown"}
  :read-more{title="Nuxt website" to="https://nuxt.com/"}
  :read-more{to="https://nuxt.com/"}
  :read-more{icon="lucide:link" to="https://nuxt.com/"}

#code
  ```mdc
  :read-more{to="/getting-started/writing/markdown"}
  :read-more{title="Nuxt website" to="https://nuxt.com/"}
  :read-more{to="https://nuxt.com/"}
  :read-more{icon="lucide:link" to="https://nuxt.com/"}
  ```
::

## 属性

::field-group
  :field{name="title" type="string"}[Read More 标题. 内部链接默认使用页面标题]
  :field{name="icon" type="string" default-value="'lucide:bookmark'"}["阅读更多"的图标]
  :field{name="to" type="string" required}[链接 URL]
  :field{name="target" type="Target"}[在链接上应用的 `target` 属性值]
::
