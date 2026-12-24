---
title: 备用主视觉组件
icon: lucide:align-left
badges:
  - value: 源代码
    icon: lucide:code
    to: https://github.com/ZTL-UwU/shadcn-docs-nuxt/blob/v2/layer/app/components/content/HeroAlt.vue
    target: _blank
  - value: 0.4.0
toc: false
---

## 使用

::code-preview
  ::hero-alt
  ---
  announcement:
    title: 'Introducing Charts'
    icon: 'lucide:pie-chart'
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
  Build your component library

  #description
  Beautifully designed components that you can copy and paste into your apps.
  ::

#code
  ```mdc
  ::hero-alt
  ---
  announcement:
    title: 'Introducing Charts'
    icon: 'lucide:pie-chart'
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
  Build your component library

  #description
  Beautifully designed components that you can copy and paste into your apps.
  ::
  ```
::

### 右侧

::code-preview
  ::hero-alt
  ---
  announcement:
    title: 'Introducing Charts'
    icon: 'lucide:pie-chart'
    to: /getting-started
  actions:
    - name: Get Started
      to: /getting-started
    - name: GitHub
      variant: ghost
      to: https://github.com/ZTL-UwU/shadcn-docs-nuxt
  mobileRight: 'top' # 'top' | 'bottom'
  ---

  #title
  Build your component library

  #description
  Beautifully designed components that you can copy and paste into your apps.

  #right
  :color-mode-image{light="/logo.svg" dark="/logo-dark.svg" alt="logo"}
  ::

#code
  ```mdc
  ::hero-alt
  ---
  announcement:
    title: 'Introducing Charts'
    icon: 'lucide:pie-chart'
    to: /getting-started
  actions:
    - name: Get Started
      to: /getting-started
    - name: GitHub
      variant: ghost
      to: https://github.com/ZTL-UwU/shadcn-docs-nuxt
  mobileRight: 'top' # 'top' | 'bottom'
  ---

  #title
  Build your component library

  #description
  Beautifully designed components that you can copy and paste into your apps.

  #right
  :color-mode-image{light="/logo.svg" dark="/logo-dark.svg" alt="logo"}
  ::
  ```
::

## 属性

`#right` 插槽显示在文本旁边.

::field-group
  :field{name="title" type="string"}[也可以使用 `#title` 插槽]
  :field{name="description" type="string"}[也可以使用 `#description` 插槽]
  :field{name="announcement" type="object"}[标题上方的公告: `title`, `icon`, `to` 和 `target`]
  :field{name="actions" type="object[]"}[按钮: `name`, `to`, `target`, `variant`, `size`, `leftIcon` 和 `rightIcon`, 与 [按钮链接](/components/docs/button-link) 相同]
  :field{name="titleAs" type="'h1' | 'h2'" default-value="'h1'"}[标题使用的元素. 在 [代码预览](/components/docs/code-preview) 中默认为 `h2`]
  :field{name="mobileRight" type="'top' | 'bottom'" default-value="'bottom'"}[`#right` 插槽在小屏幕上的位置]
::
