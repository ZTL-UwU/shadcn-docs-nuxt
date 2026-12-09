---
title: Code Group
icon: lucide:code-xml
badges:
  - value: Nuxt UI Pro
    to: https://ui.nuxt.com/pro/prose/code-group
    target: _blank
  - value: Docus
    to: https://docus.dev/api/components#codegroup
    target: _blank
  - value: Source
    icon: lucide:code
    to: https://github.com/ZTL-UwU/shadcn-docs-nuxt/blob/v2/layer/app/components/content/CodeGroup.vue
    target: _blank
---

## Usage

::stack
  ::div{class="p-4"}
    ::code-group
      ```vue [app.vue]
      <template>
        <div>
          <NuxtLayout>
            <NuxtPage />
          </NuxtLayout>
        </div>
      </template>
      ```

      ```vue [pages/index.vue]
      <template>
        <div>
          <h1>Welcome to the homepage</h1>
          <HelloWorld>
            This is an auto-imported component
          </HelloWorld>
        </div>
      </template>
      ```
    ::
  ::

  ```mdc
  ::code-group
    ```vue [app.vue]
    <template>
      <div>
        <NuxtLayout>
          <NuxtPage />
        </NuxtLayout>
      </div>
    </template>
    ```

    ```vue [pages/index.vue]
    <template>
      <div>
        <h1>Welcome to the homepage</h1>
        <HelloWorld>
          This is an auto-imported component
        </HelloWorld>
      </div>
    </template>
    ```
  ::
  ```
::

::callout{to="/components/docs/tabs"}
`::code-group`{lang="mdc"} works like `::tabs{variant="card"}`{lang="mdc"} for code blocks. The file name in `[...]` is the tab label.
::

## Props

::field-group
  :field{name="sync" type="string"}[Sync scope for `::tabs`]
  :field{name="defaultValue" type="string"}[Index or label of the tab opened first]
::
