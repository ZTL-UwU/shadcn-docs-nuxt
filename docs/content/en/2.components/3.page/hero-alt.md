---
title: HeroAlt
icon: lucide:align-left
badges:
  - value: Source
    icon: lucide:code
    to: https://github.com/ZTL-UwU/shadcn-docs-nuxt/blob/v2/layer/app/components/content/HeroAlt.vue
    target: _blank
  - value: 0.4.0
toc: false
---

## Usage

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

### Right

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

## Props

The `#right` slot goes beside the text.

::field-group
  :field{name="title" type="string"}[Also available as the `#title` slot]
  :field{name="description" type="string"}[Also available as the `#description` slot]
  :field{name="announcement" type="object"}[Pill above the title: `title`, `icon`, `to` and `target`]
  :field{name="actions" type="object[]"}[Buttons: `name`, `to`, `target`, `variant`, `size`, `leftIcon` and `rightIcon`, as in [Button Link](/components/docs/button-link)]
  :field{name="titleAs" type="'h1' | 'h2'" default-value="'h1'"}[Heading element of the title. Defaults to `h2` inside a [code preview](/components/docs/code-preview)]
  :field{name="mobileRight" type="'top' | 'bottom'" default-value="'bottom'"}[Where the `#right` slot goes on small screens]
::
