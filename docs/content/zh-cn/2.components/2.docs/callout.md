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
  A **default** callout with `code` and a [link](/).
  ::
  ::callout{color="secondary" icon="lucide:info"}
  A **secondary** callout with `code` and a [link](/).
  ::
::

```mdc
::callout{icon="lucide:info"}
  A **default** callout with `code` and a [link](/).
::

::callout{color="secondary" icon="lucide:info"}
  A **secondary** callout with `code` and a [link](/).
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
        An **info** callout with `code` and a [link](/).
      ::
      ::
      ```mdc
      ::callout{color="info" icon="lucide:info"}
        An **info** callout with `code` and a [link](/).
      ::
      ```
    ::
  ::

  ::tabs-item{label="success" icon="lucide:lightbulb"}
    ::stack
      ::div{class="p-3"}
      ::callout{color="success" icon="lucide:lightbulb"}
        A **success** callout with `code` and a [link](/).
      ::
      ::
      ```mdc
      ::callout{color="success" icon="lucide:lightbulb"}
        A **success** callout with `code` and a [link](/).
      ::
      ```
    ::
  ::

  ::tabs-item{label="warning" icon="lucide:triangle-alert"}
    ::stack
      ::div{class="p-3"}
      ::callout{color="warning" icon="lucide:triangle-alert"}
        A **warning** callout with `code` and a [link](/).
      ::
      ::
      ```mdc
      ::callout{color="warning" icon="lucide:triangle-alert"}
        A **warning** callout with `code` and a [link](/).
      ::
      ```
    ::
  ::

  ::tabs-item{label="error" icon="lucide:circle-x"}
    ::stack
      ::div{class="p-3"}
      ::callout{color="error" icon="lucide:circle-x"}
        An **error** callout with `code` and a [link](/).
      ::
      ::
      ```mdc
      ::callout{color="error" icon="lucide:circle-x"}
        An **error** callout with `code` and a [link](/).
      ::
      ```
    ::
  ::

  ::tabs-item{label="primary" icon="lucide:test-tube"}
    ::stack
      ::div{class="p-3"}
      ::callout{color="primary" icon="lucide:test-tube"}
        A **primary** callout with `code` and a [link](/).
      ::
      ::
      ```mdc
      ::callout{color="primary" icon="lucide:test-tube"}
        A **primary** callout with `code` and a [link](/).
      ::
      ```
    ::
  ::
::

### 标题

::stack
  ::div{class="p-4"}
  ::callout{title="Title" icon="lucide:layout-list"}
    An callout with a title.
  ::
  ::
  ```mdc
  ::callout{title="Title" icon="lucide:layout-list"}
    An callout with a title.
  ::
  ```
::

### 快捷方式

`::note`{lang="mdc"}, `::tip`{lang="mdc"}, `::warning`{lang="mdc"} 和 `::caution`{lang="mdc"} 是预设了颜色和图标的标注. 它们支持其他所有标注属性.

::stack
  ::div{class="p-4"}
  ::note
  Here's some additional information.
  ::
  ::tip
  Here's a helpful suggestion.
  ::
  ::warning
  Be careful with this action as it might have unexpected results.
  ::
  ::caution
  This action cannot be undone.
  ::
  ::
  ```mdc
  ::note
  Here's some additional information.
  ::

  ::tip
  Here's a helpful suggestion.
  ::

  ::warning
  Be careful with this action as it might have unexpected results.
  ::

  ::caution
  This action cannot be undone.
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
