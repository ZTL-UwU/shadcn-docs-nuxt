---
title: 垂直堆叠
icon: lucide:rows-3
badges:
  - value: 源代码
    icon: lucide:code
    to: https://github.com/ZTL-UwU/shadcn-docs-nuxt/blob/v2/layer/app/components/content/Stack.vue
    target: _blank
  - value: 0.6.2
---

## 使用

::code-preview
  ::stack
  ::div{class="p-6 text-3xl font-bold"}
  ✨ shadcn-docs-nuxt
  ::
  ```mdc
  ---
  title: Installation
  description: How to install shadcn-docs-nuxt in your app.
  icon: lucide:play
  ---

  ## Using the starter template
  ```
  :pm-x{command="create-shadcn-docs-nuxt my-docs"}
  :read-more{title="Installation" to="/getting-started/installation"}
  ::card
  ---
  title: Components
  icon: lucide:box
  ---
  See MDC components provided by **shadcn-docs-nuxt**.
  ::
  ::

#code
  ````mdc
  ::stack
    ::div{class="p-6 text-3xl font-bold"}
    ✨ shadcn-docs-nuxt
    ::
    ```mdc
    ---
    title: Installation
    description: How to install shadcn-docs-nuxt in your app.
    icon: lucide:play
    ---

    ## Using the starter template
    ```
    :pm-x{command="create-shadcn-docs-nuxt my-docs"}
    :read-more{title="Installation" to="/getting-started/installation"}
    ::card
    ---
    title: Components
    icon: lucide:box
    ---
    See MDC components provided by **shadcn-docs-nuxt**.
    ::
  ::
  ````
::

可堆叠组件:

- `div`
- Code Blocks
- `callout`
- `read-more`
- `code-group`
- `code-tree`
- `card`
- `tabs`
- `pm-install`
- `pm-run`
- `pm-x`
