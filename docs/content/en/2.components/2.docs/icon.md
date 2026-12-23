---
title: Icon
icon: lucide:star
badges:
  - value: Docus
    to: https://docus.dev/api/components#icon
    target: _blank
  - value: Source
    icon: lucide:code
    to: https://github.com/ZTL-UwU/shadcn-docs-nuxt/blob/v2/layer/app/components/content/SmartIcon.vue
    target: _blank
---

::callout{to="https://github.com/nuxt-modules/icon" target="_blank"}
The icon component uses **Nuxt Icon** under the hood. Check out the usage guide from Nuxt Icon.
::

## Usage

::code-preview
  :icon{name="lucide:box"}
  :icon{name="vscode-icons:file-type-js-official"}
  :icon{name="vscode-icons:file-type-vue"}
  :icon{name="vscode-icons:file-type-nuxt" :size="30"}

#code
  ```mdc
  :icon{name="lucide:box"}
  :icon{name="vscode-icons:file-type-js-official"}
  :icon{name="vscode-icons:file-type-vue"}
  :icon{name="vscode-icons:file-type-nuxt" :size="30"}
  ```
::

If you want to use other icons, it is highly recommended to install them locally, which is faster and more reliable on both SSR and client-side.

```bash [Terminal]
npm i -D @iconify-json/collection-name
```

`@iconify-json/lucide`, `@iconify-json/vscode-icons` and `@iconify-json/simple-icons` are installed by default.

### Smart Icon

:badge[0.5.3]{variant="outline"}

You can put iconify icons, emojis and urls in `smart-icon`. Smart icon will render them automatically. In v2, `:icon` is an alias to `:smart-icon`, so it accepts all three too.

::code-preview
  **Iconify**

  :smart-icon{name="lucide:box"} :smart-icon{name="vscode-icons:file-type-js-official"} :smart-icon{name="vscode-icons:file-type-vue"}

  **Emojis**

  :smart-icon{name="😍"} :smart-icon{name="🚀"} :smart-icon{name="🎉" :size="30"}

  **URL**

  :smart-icon{name="/favicon.ico" :size="20"} :smart-icon{name="https://vueuse.org/favicon.svg" :size="40"}

#code
  ```mdc
  **Iconify**

  :smart-icon{name="lucide:box"} :smart-icon{name="vscode-icons:file-type-js-official"} :smart-icon{name="vscode-icons:file-type-vue"}

  **Emojis**

  :smart-icon{name="😍"} :smart-icon{name="🚀"} :smart-icon{name="🎉" :size="30"}

  **URL**

  :smart-icon{name="/favicon.ico" :size="20"} :smart-icon{name="https://vueuse.org/favicon.svg" :size="40"}
  ```
::

## Props

::field-group
  :field{name="name" type="string"}[Iconify name, emoji, or image URL]
  :field{name="size" type="number | string" default-value="'1em'"}[Size in pixels, or any CSS size]
::
