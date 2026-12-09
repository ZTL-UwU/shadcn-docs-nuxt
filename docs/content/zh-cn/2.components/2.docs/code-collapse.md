---
title: 代码折叠
icon: lucide:fold-vertical
badges:
  - value: Docus
    to: https://docus.dev/
    target: _blank
  - value: 源代码
    icon: lucide:code
    to: https://github.com/ZTL-UwU/shadcn-docs-nuxt/blob/v2/layer/app/components/content/CodeCollapse.vue
    target: _blank
  - value: 2.0.0
---

## 使用

包裹较长的代码块或代码组, 在读者展开之前只显示前几行.

::stack
  ::div{class="p-4"}
    ::code-collapse
    ```ts [nuxt.config.ts]
    export default defineNuxtConfig({
      extends: ['shadcn-docs-nuxt'],
      i18n: {
        defaultLocale: 'en',
        locales: [
          { code: 'en', name: 'English', language: 'en-US' },
          { code: 'zh-cn', name: '简体中文', language: 'zh-CN' },
        ],
      },
      site: {
        url: 'https://example.com',
      },
      compatibilityDate: '2026-12-01',
    });
    ```
    ::
  ::
  ````mdc
  ::code-collapse
  ```ts [nuxt.config.ts]
  export default defineNuxtConfig({
    extends: ['shadcn-docs-nuxt'],
    i18n: {
      defaultLocale: 'en',
      locales: [
        { code: 'en', name: 'English', language: 'en-US' },
        { code: 'zh-cn', name: '简体中文', language: 'zh-CN' },
      ],
    },
    site: {
      url: 'https://example.com',
    },
    compatibilityDate: '2026-12-01',
  });
  ```
  ::
  ````
::

对于单个代码块, 使用 `collapse` 元信息即可实现相同效果, 无需包裹.

:read-more{to="/components/prose/code-blocks#collapse-code"}

## 属性

::field-group
  :field{name="name" type="string" default-value="'code'"}[被隐藏内容的名称, 用于按钮文本]
  :field{name="openText" type="string" default-value="'Expand'"}[折叠时的按钮文本]
  :field{name="closeText" type="string" default-value="'Collapse'"}[展开时的按钮文本]
  :field{name="icon" type="string" default-value="'lucide:chevron-down'"}[按钮图标]
  :field{name="open" type="boolean" default-value="false"}[初始为展开状态]
::
