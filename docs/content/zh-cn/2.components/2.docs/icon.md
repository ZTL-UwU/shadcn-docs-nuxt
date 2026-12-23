---
title: 图标
icon: lucide:star
badges:
  - value: Docus
    to: https://docus.dev/api/components#icon
    target: _blank
  - value: 源代码
    icon: lucide:code
    to: https://github.com/ZTL-UwU/shadcn-docs-nuxt/blob/v2/layer/app/components/content/SmartIcon.vue
    target: _blank
---

::callout{to="https://github.com/nuxt-modules/icon" target="_blank"}
图标组件在底层使用了 **Nuxt Icon**. 请查看 Nuxt Icon 的使用指南.
::

## 使用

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

如果你想使用其他图标, 强烈建议将它们本地安装, 这在 SSR 和客户端都更快速, 更可靠.

```bash [Terminal]
npm i -D @iconify-json/collection-name
```

默认已安装 `@iconify-json/lucide`, `@iconify-json/vscode-icons` 和 `@iconify-json/simple-icons`.

### 智能图标

:badge[0.5.3]{variant="outline"}

你可以在 `smart-icon` 中使用 iconify 图标, emoji 和 url. Smart icon 会自动渲染它们. 在 v2 中, `:icon` 是 `:smart-icon` 的别名, 因此同样支持这三种.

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

## 属性

::field-group
  :field{name="name" type="string"}[Iconify 图标名称, emoji 或图片 URL]
  :field{name="size" type="number | string" default-value="'1em'"}[尺寸 (像素), 或任意 CSS 尺寸]
::
