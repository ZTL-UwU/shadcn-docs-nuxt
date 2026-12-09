---
title: Color Mode Image
icon: lucide:sun-moon
badges:
  - value: Nuxt UI
    to: https://ui.nuxt.com/
    target: _blank
  - value: Source
    icon: lucide:code
    to: https://github.com/ZTL-UwU/shadcn-docs-nuxt/blob/v2/layer/app/components/content/ColorModeImage.vue
    target: _blank
  - value: 1.1.0
---

## Usage

Show a different image in light and dark mode. The switch is done with CSS only, so the right image is there on the first paint.

::stack
  ::div{class="p-4"}
    ::color-mode-image
    ---
    light: /prose-img/light.png
    dark: /prose-img/dark.png
    alt: Color Mode Image
    ---
    ::
  ::
  ```mdc
  ::color-mode-image
  ---
  light: /prose-img/light.png
  dark: /prose-img/dark.png
  alt: Color Mode Image
  ---
  ::
  ```
::

::note
v1's `srcLight` and `srcDark` props still work, but are deprecated.
::

## Props

::field-group
  :field{name="light" type="string"}[Image shown in light mode]
  :field{name="dark" type="string"}[Image shown in dark mode]
  :field{name="alt" type="string"}[Alternative text]
  :field{name="width" type="string | number"}
  :field{name="height" type="string | number"}
::
