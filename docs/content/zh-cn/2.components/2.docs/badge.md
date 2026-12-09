---
title: 徽章
icon: lucide:badge
badges:
  - value: Docus
    to: https://docus.dev/api/components#badge
    target: _blank
  - value: 源代码
    icon: lucide:code
    to: https://github.com/ZTL-UwU/shadcn-docs-nuxt/blob/v2/layer/app/components/content/Badge.vue
    target: _blank
---

## 使用

::stack
  ::div{class="p-3"}
  ::badge
    Default
  ::
  ::badge{size="sm"}
    Small
  ::
  ::
  ```mdc
  ::badge
    Default
  ::
  ::badge{size="sm"}
    Small
  ::
  ```
::

### 变体

::tabs{variant="line"}
  ::tabs-item{label="outline"}
    ::stack
      ::div{class="p-3"}
      :badge[Outline]{variant="outline"}
      ::
      ```mdc
      :badge[Outline]{variant="outline"}
      ```
    ::
  ::

  ::tabs-item{label="secondary"}
    ::stack
      ::div{class="p-3"}
      :badge[Secondary]{variant="secondary"}
      ::
      ```mdc
      :badge[Secondary]{variant="secondary"}
      ```
    ::
  ::

  ::tabs-item{label="info"}
    ::stack
      ::div{class="p-3"}
      :badge[Info]{color="info"}
      ::
      ```mdc
      :badge[Info]{color="info"}
      ```
    ::
  ::

  ::tabs-item{label="warning"}
    ::stack
      ::div{class="p-3"}
      :badge[Warning]{color="warning"}
      ::
      ```mdc
      :badge[Warning]{color="warning"}
      ```
    ::
  ::

  ::tabs-item{label="success"}
    ::stack
      ::div{class="p-3"}
      :badge[Success]{color="success"}
      ::
      ```mdc
      :badge[Success]{color="success"}
      ```
    ::
  ::

  ::tabs-item{label="error"}
    ::stack
      ::div{class="p-3"}
      :badge[Error]{color="error"}
      ::
      ```mdc
      :badge[Error]{color="error"}
      ```
    ::
  ::
::

### 链接

::stack
  ::div{class="p-3"}
  ::badge{variant="outline" color="info" to="https://github.com/ZTL-UwU/shadcn-docs-nuxt" target="_blank"}
  Link
  ::
  ::
  ```mdc
  ::badge{variant="outline" color="info" to="https://github.com/ZTL-UwU/shadcn-docs-nuxt" target="_blank"}
  Link
  ::
  ```
::

## 属性

::field-group
  :field{name="color" type="'neutral' | 'primary' | 'secondary' | 'success' | 'info' | 'warning' | 'error'"}[语义颜色]
  :field{name="type" type="'default' | 'info' | 'warning' | 'success' | 'danger' | 'lime'"}[`color` 在 v1 中的名称. `danger` 对应 `error`, `lime` 对应 `success`]
  :field{name="label" type="string"}[徽章文本. 也可以使用默认插槽]
  :field{name="icon" type="string"}[文本前的图标]
  :field{name="variant" type="'default' | 'secondary' | 'destructive' | 'outline'" default-value="'default'"}
  :field{name="size" type="'md' | 'sm'" default-value="'md'"}
  :field{name="to" type="string"}[链接 URL]
  :field{name="target" type="Target"}[在链接上应用的 `target` 属性值]
::
