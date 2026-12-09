---
title: 折叠区域
icon: lucide:list-collapse
badges:
  - value: Nuxt UI Pro
    to: https://ui.nuxt.com/pro/prose/collapsible
    target: _blank
  - value: 源代码
    icon: lucide:code
    to: https://github.com/ZTL-UwU/shadcn-docs-nuxt/blob/v2/layer/app/components/content/Collapsible.vue
    target: _blank
  - value: 0.5.8
---

## 使用

### 简单式

::stack
  ::div{class="p-4 md:p-6"}
    ::collapsible
    #title
    Show properties

    #content
    This is a **Simple** style collapsible.
    ::
  ::
  ```mdc
  ::collapsible
  #title
  Show properties

  #content
  This is a **Simple** style collapsible.
  ::
  ```
::

### 卡片

::stack
  ::div{class="p-4 md:p-6"}
    ::collapsible{variant="card" title="@peduarte starred 3 repositories"}
    @radix-ui/primitives
    ::
  ::
  ```mdc
  ::collapsible{variant="card" title="@peduarte starred 3 repositories"}
  @radix-ui/primitives
  ::
  ```
::

## 属性

::field-group
  :field{name="variant" type="'simple' | 'card'" default-value="'simple'"}
  :field{name="title" type="string"}[固定的折叠标题. 也可以使用 `#title` 插槽]
  :field{name="name" type="string" default-value="'properties'"}[没有标题时, 触发器显示为 `Show <name>` / `Hide <name>`]
  :field{name="openText" type="string" default-value="'Show'"}
  :field{name="closeText" type="string" default-value="'Hide'"}
  :field{name="icon" type="string" default-value="'lucide:chevron-down'"}[触发器图标 (`simple` 变体)]
  :field{name="defaultOpen" type="boolean" default-value="false"}
::
