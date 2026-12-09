---
title: 代码预览
icon: lucide:app-window-mac
badges:
  - value: Docus
    to: https://docus.dev/
    target: _blank
  - value: 源代码
    icon: lucide:code
    to: https://github.com/ZTL-UwU/shadcn-docs-nuxt/blob/v2/layer/app/components/content/CodePreview.vue
    target: _blank
  - value: 2.0.0
---

## 使用

在代码上方显示其渲染效果. 示例放在默认插槽中, 代码放在 `#code` 中.

::stack
  ::div{class="p-4"}
    ::code-preview
    :badge[Badge] :badge[Outline]{variant="outline"}

    #code
    ```mdc
    :badge[Badge] :badge[Outline]{variant="outline"}
    ```
    ::
  ::
  ````mdc
  ::code-preview
  :badge[Badge] :badge[Outline]{variant="outline"}

  #code
  ```mdc
  :badge[Badge] :badge[Outline]{variant="outline"}
  ```
  ::
  ````
::

::note
`::stack`{lang="mdc"} 可以对任意数量的块实现相同效果.
::

:read-more{to="/components/docs/stack"}
