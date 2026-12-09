---
title: 标注
icon: lucide:megaphone
badges:
  - value: Nuxt UI Pro
    to: https://ui.nuxt.com/pro/prose/callout
    target: _blank
  - value: 源代码
    icon: lucide:code
    to: https://github.com/ZTL-UwU/shadcn-docs-nuxt/blob/v2/layer/app/components/content/Callout.vue
    target: _blank
---

## 使用

::stack
::div{class="p-4"}
  ::callout{icon="lucide:info"}
  一个包含 `code` 和[链接](/zh-cn)的**默认**标注.
  ::
  ::callout{color="secondary" icon="lucide:info"}
  一个包含 `code` 和[链接](/zh-cn)的**次要**标注.
  ::
::

```mdc
::callout{icon="lucide:info"}
  一个包含 `code` 和[链接](/zh-cn)的**默认**标注.
::

::callout{color="secondary" icon="lucide:info"}
  一个包含 `code` 和[链接](/zh-cn)的**次要**标注.
::
```
::

### 链接

::stack
  ::div{class="p-4"}
    ::callout{to="https://github.com/ZTL-UwU/shadcn-docs-nuxt" target="_blank" icon="lucide:link"}
      A **link** callout.
    ::
  ::
  ```mdc
  ::callout{to="https://github.com/ZTL-UwU/shadcn-docs-nuxt" target="_blank" icon="lucide:link"}
    A **link** callout.
  ::
  ```
::

### 变体

::tabs{variant="line"}
  ::tabs-item{label="info" icon="lucide:info"}
    ::stack
      ::div{class="p-3"}
      ::callout{color="info" icon="lucide:info"}
        一个包含 `code` 和[链接](/zh-cn)的**信息**标注.
      ::
      ::
      ```mdc
      ::callout{color="info" icon="lucide:info"}
        一个包含 `code` 和[链接](/zh-cn)的**信息**标注.
      ::
      ```
    ::
  ::

  ::tabs-item{label="success" icon="lucide:lightbulb"}
    ::stack
      ::div{class="p-3"}
      ::callout{color="success" icon="lucide:lightbulb"}
        一个包含 `code` 和[链接](/zh-cn)的**成功**标注.
      ::
      ::
      ```mdc
      ::callout{color="success" icon="lucide:lightbulb"}
        一个包含 `code` 和[链接](/zh-cn)的**成功**标注.
      ::
      ```
    ::
  ::

  ::tabs-item{label="warning" icon="lucide:triangle-alert"}
    ::stack
      ::div{class="p-3"}
      ::callout{color="warning" icon="lucide:triangle-alert"}
        一个包含 `code` 和[链接](/zh-cn)的**警告**标注.
      ::
      ::
      ```mdc
      ::callout{color="warning" icon="lucide:triangle-alert"}
        一个包含 `code` 和[链接](/zh-cn)的**警告**标注.
      ::
      ```
    ::
  ::

  ::tabs-item{label="error" icon="lucide:circle-x"}
    ::stack
      ::div{class="p-3"}
      ::callout{color="error" icon="lucide:circle-x"}
        一个包含 `code` 和[链接](/zh-cn)的**错误**标注.
      ::
      ::
      ```mdc
      ::callout{color="error" icon="lucide:circle-x"}
        一个包含 `code` 和[链接](/zh-cn)的**错误**标注.
      ::
      ```
    ::
  ::

  ::tabs-item{label="primary" icon="lucide:test-tube"}
    ::stack
      ::div{class="p-3"}
      ::callout{color="primary" icon="lucide:test-tube"}
        一个包含 `code` 和[链接](/zh-cn)的**主要**标注.
      ::
      ::
      ```mdc
      ::callout{color="primary" icon="lucide:test-tube"}
        一个包含 `code` 和[链接](/zh-cn)的**主要**标注.
      ::
      ```
    ::
  ::
::

### 标题

::stack
  ::div{class="p-4"}
  ::callout{title="Title" icon="lucide:layout-list"}
    一个带标题的标注.
  ::
  ::
  ```mdc
  ::callout{title="Title" icon="lucide:layout-list"}
    一个带标题的标注.
  ::
  ```
::

### 快捷方式

`::note`{lang="mdc"}, `::tip`{lang="mdc"}, `::warning`{lang="mdc"} 和 `::caution`{lang="mdc"} 是预设了颜色和图标的标注. 它们支持其他所有标注属性.

::stack
  ::div{class="p-4"}
    ::note
      这是一些补充信息.
    ::
    ::tip
      这是一条实用的建议.
    ::
    ::warning
      请谨慎操作, 这可能会产生意想不到的结果.
    ::
    ::caution
      此操作无法撤销.
    ::
  ::
```mdc
::note
这是一些补充信息.
::

::tip
这是一条实用的建议.
::

::warning
请谨慎操作, 这可能会产生意想不到的结果.
::

::caution
此操作无法撤销.
::
```
::

## 属性

::field-group
  :field{name="title" type="string"}[标注标题. 也可以使用 `#title` 插槽]
  :field{name="icon" type="string"}[标注图标]
  :field{name="color" type="'neutral' | 'primary' | 'secondary' | 'success' | 'info' | 'warning' | 'error'" default-value="'neutral'"}
  :field{name="to" type="string"}[链接 URL]
  :field{name="target" type="Target"}[在链接上应用的 `target` 属性值]
  :field{name="external" type="boolean"}[`target='_blank'` 的别名]
  :field{name="showLinkIcon" type="boolean" default-value="true"}[是否显示链接指示图标 :icon{name="lucide:arrow-up-right"}]
::
