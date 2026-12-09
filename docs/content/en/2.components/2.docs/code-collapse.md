---
title: Code Collapse
icon: lucide:fold-vertical
badges:
  - value: Docus
    to: https://docus.dev/
    target: _blank
  - value: Source
    icon: lucide:code
    to: https://github.com/ZTL-UwU/shadcn-docs-nuxt/blob/v2/layer/app/components/content/CodeCollapse.vue
    target: _blank
  - value: 2.0.0
---

## Usage

Wrap a long code block, or a code group, to show only its first lines until the reader expands it.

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

For a single code block, the `collapse` meta does the same without a wrapper.

:read-more{to="/components/prose/code-blocks#collapse-code"}

## Props

::field-group
  :field{name="name" type="string" default-value="'code'"}[What is hidden, used in the button label]
  :field{name="openText" type="string" default-value="'Expand'"}[Button text while collapsed]
  :field{name="closeText" type="string" default-value="'Collapse'"}[Button text while expanded]
  :field{name="icon" type="string" default-value="'lucide:chevron-down'"}[Button icon]
  :field{name="open" type="boolean" default-value="false"}[Start expanded]
::
