---
title: 主视觉组件
icon: lucide:align-center
badges:
  - value: 源代码
    icon: lucide:code
    to: https://github.com/ZTL-UwU/shadcn-docs-nuxt/blob/v2/layer/app/components/content/Hero.vue
    target: _blank
---

## 使用

::code-preview
  ::hero
  ---
  announcement:
    title: 'Release v1.0.0'
    icon: 'lucide:party-popper'
    to: /getting-started
  actions:
    - name: Get Started
      to: /getting-started
    - name: GitHub
      variant: outline
      to: https://github.com/ZTL-UwU/shadcn-docs-nuxt
      leftIcon: 'lucide:github'
  ---

  #title
  Effortless and Beautiful :br Docs Template.

  #description
  Beautifully designed Nuxt Content template with shadcn-vue. :br Customizable. Compatible. Open Source.
  ::

#code
  ```mdc
  ::hero
  ---
  announcement:
    title: 'Release v1.0.0'
    icon: 'lucide:party-popper'
    to: /getting-started
  actions:
    - name: Get Started
      to: /getting-started
    - name: GitHub
      variant: outline
      to: https://github.com/ZTL-UwU/shadcn-docs-nuxt
      leftIcon: 'lucide:github'
  ---

  #title
  Effortless and Beautiful :br Docs Template.

  #description
  Beautifully designed Nuxt Content template with shadcn-vue. :br Customizable. Compatible. Open Source.
  ::
  ```
::

## 属性

默认插槽显示在按钮下方.

::field-group
  :field{name="title" type="string"}[也可以使用 `#title` 插槽]
  :field{name="description" type="string"}[也可以使用 `#description` 插槽]
  :field{name="announcement" type="object"}[标题上方的公告: `title`, `icon`, `to` 和 `target`]
  :field{name="actions" type="object[]"}[按钮: `name`, `to`, `target`, `variant`, `size`, `leftIcon` 和 `rightIcon`, 与 [按钮链接](/components/docs/button-link) 相同]
  :field{name="titleAs" type="'h1' | 'h2'" default-value="'h1'"}[标题使用的元素. 在 [代码预览](/components/docs/code-preview) 中默认为 `h2`]
::
