---
title: Hero
icon: lucide:align-center
badges:
  - value: Source
    icon: lucide:code
    to: https://github.com/ZTL-UwU/shadcn-docs-nuxt/blob/v2/layer/app/components/content/Hero.vue
    target: _blank
---

## Usage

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

## Props

The default slot goes below the buttons.

::field-group
  :field{name="title" type="string"}[Also available as the `#title` slot]
  :field{name="description" type="string"}[Also available as the `#description` slot]
  :field{name="announcement" type="object"}[Pill above the title: `title`, `icon`, `to` and `target`]
  :field{name="actions" type="object[]"}[Buttons: `name`, `to`, `target`, `variant`, `size`, `leftIcon` and `rightIcon`, as in [Button Link](/components/docs/button-link)]
  :field{name="titleAs" type="'h1' | 'h2'" default-value="'h1'"}[Heading element of the title. Defaults to `h2` inside a [code preview](/components/docs/code-preview)]
::
