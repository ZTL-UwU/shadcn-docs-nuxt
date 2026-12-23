---
title: 特性网格
description: 用细线分隔的简短特性网格, 适用于落地页.
icon: lucide:layout-grid
badges:
  - value: 源代码
    icon: lucide:code
    to: https://github.com/ZTL-UwU/shadcn-docs-nuxt/blob/v2/layer/app/components/content/FeatureGrid.vue
    target: _blank
  - value: 2.0.0
---

如果每一项需要独立展示, 请使用 [卡片组](/components/docs/card-group).

## 使用

::code-preview
::feature-grid
  ::feature-item{icon="lucide:file-text" title="Markdown"}
  在普通的 `.md` 文件中编写页面.
  ::
  ::feature-item{icon="lucide:palette" title="主题"}
  颜色和圆角来自 shadcn-vue 的设计令牌.
  ::
  ::feature-item{icon="lucide:search" title="搜索" to="/getting-started/introduction"}
  无需额外配置的全文搜索.
  ::
::

#code
```mdc
::feature-grid
  ::feature-item{icon="lucide:file-text" title="Markdown"}
  在普通的 `.md` 文件中编写页面.
  ::
  ::feature-item{icon="lucide:palette" title="主题"}
  颜色和圆角来自 shadcn-vue 的设计令牌.
  ::
  ::feature-item{icon="lucide:search" title="搜索" to="/getting-started/introduction"}
  无需额外配置的全文搜索.
  ::
::
```
::

## 属性

### 特性网格

::field-group
  :field{name="cols" type="2 | 3 | 4" default-value="3"}[桌面端的列数. 在小屏幕上会堆叠显示.]
::

### 特性项

::field-group
  :field{name="title" type="string"}[标题. 也可以使用 `#title` 插槽.]
  :field{name="description" type="string"}[描述. 也可以使用默认插槽.]
  :field{name="icon" type="string"}[标题前显示的图标.]
  :field{name="to" type="string"}[将该项变为链接.]
  :field{name="target" type="string"}[链接的打开方式.]
::
