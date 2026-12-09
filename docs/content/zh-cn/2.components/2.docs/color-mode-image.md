---
title: 颜色模式图片
icon: lucide:sun-moon
badges:
  - value: Nuxt UI
    to: https://ui.nuxt.com/
    target: _blank
  - value: 源代码
    icon: lucide:code
    to: https://github.com/ZTL-UwU/shadcn-docs-nuxt/blob/v2/layer/app/components/content/ColorModeImage.vue
    target: _blank
  - value: 1.1.0
---

## 使用

在浅色和深色模式下显示不同的图片. 切换仅通过 CSS 完成, 因此首次绘制时就会显示正确的图片.

::stack
  ::div{class="p-4"}
    ::color-mode-image
    ---
    light: /prose-img/light.png
    dark: /prose-img/dark.png
    alt: 颜色模式图像
    ---
    ::
  ::
  ```mdc
  ::color-mode-image
  ---
  light: /prose-img/light.png
  dark: /prose-img/dark.png
  alt: 颜色模式图像
  ---
  ::
  ```
::

::note
v1 的 `srcLight` 和 `srcDark` 属性仍然可用, 但已弃用.
::

## 属性

::field-group
  :field{name="light" type="string"}[浅色模式下显示的图片]
  :field{name="dark" type="string"}[深色模式下显示的图片]
  :field{name="alt" type="string"}[替代文本]
  :field{name="width" type="string | number"}
  :field{name="height" type="string | number"}
::
