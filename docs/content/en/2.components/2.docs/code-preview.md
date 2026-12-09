---
title: Code Preview
icon: lucide:app-window-mac
badges:
  - value: Docus
    to: https://docus.dev/
    target: _blank
  - value: Source
    icon: lucide:code
    to: https://github.com/ZTL-UwU/shadcn-docs-nuxt/blob/v2/layer/app/components/content/CodePreview.vue
    target: _blank
  - value: 2.0.0
---

## Usage

Show a rendered example above the code that produces it. The example goes in the default slot and the code in `#code`.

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
`::stack`{lang="mdc"} does the same for any number of blocks.
::

:read-more{to="/components/docs/stack"}
